import { describe, expect, it, vi } from "vitest";
import { createApply } from "../src/apply.ts";
import type { Source } from "../src/prompt.ts";
import type { Rule } from "../src/rules.ts";

const codeMode: Source = { key: "core/codemode", text: "# Code Mode\ncatalog" };
const skills: Source = { key: "core/skill-guidance", text: "# Skills\nlist" };

const makeEvent = (agent = "test") => {
	return {
		agent,
		system: [
			{ text: "You are a test agent." },
			{
				text: `${codeMode.text}\n\n${skills.text}`,
				metadata: { experimental: { instructions: [codeMode, skills] } },
			},
		],
		tools: { read: {}, skill: {} } as Record<string, unknown>,
	};
};

describe("createApply", () => {
	it("leaves agents without a rule untouched", () => {
		const apply = createApply({});
		const event = makeEvent();
		const before = structuredClone(event);

		apply(event);

		expect(event).toEqual(before);
	});

	it("drops the selected sources", () => {
		const event = makeEvent();

		createApply({ agents: { test: { drop: { sources: ["core/codemode"] } } } })(event);

		expect(event.system).toHaveLength(2);
		expect(event.system[1].text).toBe(skills.text);
	});

	it("drops the system and keeps the persona", () => {
		const event = makeEvent();

		createApply({ agents: { test: { drop: { system: true } } } })(event);

		expect(event.system).toHaveLength(1);
		expect(event.system[0].text).toBe("You are a test agent.");
	});

	it("empties the prompt for keep.nothing", () => {
		const event = makeEvent();

		createApply({ agents: { test: { keep: { nothing: true } } } })(event);

		expect(event.system).toHaveLength(0);
	});

	it("changes nothing for drop.nothing", () => {
		const event = makeEvent();
		const before = structuredClone(event);

		createApply({ agents: { test: { drop: { nothing: true } } } })(event);

		expect(event).toEqual(before);
	});

	it("keeps only source parts for keep.system", () => {
		const event = makeEvent();
		event.system.push({ text: "When you create a worktree outside the current working directory" });

		createApply({ agents: { test: { keep: { system: true } } } })(event);

		expect(event.system).toHaveLength(1);
		expect(event.system[0].text).toBe(`${codeMode.text}\n\n${skills.text}`);
	});

	it("keeps only allowed sources within kept system parts", () => {
		const event = makeEvent();

		createApply({
			agents: { test: { keep: { system: true, sources: ["core/codemode"] } } },
		})(event);

		expect(event.system).toHaveLength(1);
		expect(event.system[0].text).toBe(codeMode.text);
	});

	it("falls back to the wildcard agent", () => {
		const event = makeEvent("other");

		createApply({ agents: { "*": { drop: { sources: ["core/codemode"] } } } })(event);

		expect(event.system[1].text).toBe(skills.text);
	});

	it("prefers a named agent over the wildcard", () => {
		const event = makeEvent();
		const before = structuredClone(event);

		createApply({ agents: { "*": { keep: { nothing: true } }, test: { drop: {} } } })(event);

		expect(event).toEqual(before);
	});

	it("warns once per unmatched pattern", () => {
		const warn = vi.fn();
		const apply = createApply({ agents: { test: { drop: { sources: ["core/missing"] } } } }, warn);

		apply(makeEvent());
		apply(makeEvent());

		expect(warn).toHaveBeenCalledTimes(1);
		expect(warn).toHaveBeenCalledWith("core/missing");
	});

	it("stays quiet and unchanged when the source text is absent", () => {
		const warn = vi.fn();
		const event = makeEvent();
		event.system[1].text = skills.text;

		createApply({ agents: { test: { drop: { sources: ["core/codemode"] } } } }, warn)(event);

		expect(warn).not.toHaveBeenCalled();
		expect(event.system[1].text).toBe(skills.text);
	});

	it("removes a whole prompt part by leading text", () => {
		const event = makeEvent();
		event.system.splice(1, 0, { text: "# Your Model\n- Name: Test" });

		createApply({
			agents: {
				test: { drop: { sources: ["core/codemode"], parts: ["# Your Model"] } },
			},
		})(event);

		expect(event.system.some((part) => part.text.startsWith("# Your Model"))).toBe(false);
		expect(event.system[0].text).toBe("You are a test agent.\n");
		expect(event.system[1].text).toBe(skills.text);
	});

	it("adds a blank line when a middle part is stripped empty", () => {
		const event = makeEvent();
		event.system.push({ text: "When you create a worktree outside the current working directory" });

		createApply({ agents: { test: { drop: { system: true } } } })(event);

		expect(event.system).toHaveLength(2);
		expect(event.system[0].text).toBe("You are a test agent.\n");
	});

	it("leaves the last part without a trailing newline", () => {
		const event = {
			agent: "test",
			system: [{ text: "You are a test agent." }, { text: "# Your Model\n- Name: Test" }],
		};

		createApply({ agents: { test: { drop: { parts: ["# Your Model"] } } } })(event);

		expect(event.system).toHaveLength(1);
		expect(event.system[0].text).toBe("You are a test agent.");
	});

	it("adds no leading newline when the first part is dropped", () => {
		const event = {
			agent: "test",
			system: [{ text: "# Your Model\n- Name: Test" }, { text: "You are a test agent." }],
		};

		createApply({ agents: { test: { drop: { parts: ["# Your Model"] } } } })(event);

		expect(event.system).toHaveLength(1);
		expect(event.system[0].text).toBe("You are a test agent.");
	});

	it("collapses existing trailing newlines to one", () => {
		const event = {
			agent: "test",
			system: [
				{ text: "You are a test agent.\n\n" },
				{ text: "# Your Model\n- Name: Test" },
				{ text: "Skills provide specialized instructions" },
			],
		};

		createApply({ agents: { test: { drop: { parts: ["# Your Model"] } } } })(event);

		expect(event.system[0].text).toBe("You are a test agent.\n");
	});

	it("warns once for a part prefix that matches nothing", () => {
		const warn = vi.fn();
		const apply = createApply({ agents: { test: { drop: { parts: ["# Missing"] } } } }, warn);

		apply(makeEvent());
		apply(makeEvent());

		expect(warn).toHaveBeenCalledTimes(1);
		expect(warn).toHaveBeenCalledWith("# Missing");
	});

	it("ignores a legacy array rule without throwing", () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		const apply = createApply({ agents: { test: ["core/codemode"] as unknown as Rule } });
		const event = makeEvent();
		const before = structuredClone(event);

		expect(() => apply(event)).not.toThrow();
		expect(event).toEqual(before);
		expect(warn).toHaveBeenCalledWith("[strip-instructions] invalid rule for: test");
		warn.mockRestore();
	});

	it("ignores a legacy default rule without throwing", () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		const apply = createApply({ default: [] as unknown as Rule });
		const event = makeEvent();
		const before = structuredClone(event);

		expect(() => apply(event)).not.toThrow();
		expect(event).toEqual(before);
		expect(warn).toHaveBeenCalledWith("[strip-instructions] invalid rule for: default");
		warn.mockRestore();
	});

	it("drops matching tools only", () => {
		const event = makeEvent();
		event.tools = { browser_back: {}, browser_click: {}, read: {}, skill: {} };

		createApply({ agents: { test: { drop: { tools: ["browser_*"] } } } })(event);

		expect(Object.keys(event.tools ?? {}).sort()).toEqual(["read", "skill"]);
	});

	it("drops matching skills from the guidance", () => {
		const guidance = `<available_skills>
  <skill>
    <id>browser</id>
    <name>Browser</name>
    <description>web</description>
  </skill>
  <skill>
    <id>test</id>
    <name>test</name>
    <description>smoke</description>
  </skill>
</available_skills>`;
		const event = {
			agent: "test",
			system: [
				{
					text: guidance,
					metadata: {
						experimental: {
							instructions: [{ key: "core/skill-guidance", text: guidance }],
						},
					},
				},
			],
		};

		createApply({ agents: { test: { drop: { skills: ["browser"] } } } })(event);

		expect(event.system[0].text).not.toContain("<id>browser</id>");
		expect(event.system[0].text).toContain("<id>test</id>");
	});
});
