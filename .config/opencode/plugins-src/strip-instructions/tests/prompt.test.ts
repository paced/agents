import { describe, expect, it } from "vitest";
import { dropParts, type Source, sourcesOf, stripPart } from "../src/prompt.ts";

const codeMode: Source = { key: "core/codemode", text: "# Code Mode\ncatalog" };
const skills: Source = { key: "core/skill-guidance", text: "# Skills\nlist" };

const part = (text: string, sources: Source[]) => {
	return {
		text,
		metadata: { experimental: { instructions: sources } },
	};
};

describe("stripPart", () => {
	it("removes a source and keeps the rest", () => {
		const target = part(`${codeMode.text}\n\n${skills.text}`, [codeMode, skills]);

		stripPart(target, new Set(["core/codemode"]));

		expect(target.text).toBe(skills.text);
		expect(sourcesOf(target)).toEqual([skills]);
	});

	it("removes several sources at once", () => {
		const target = part(`${codeMode.text}\n\n${skills.text}`, [codeMode, skills]);

		stripPart(target, new Set(["core/codemode", "core/skill-guidance"]));

		expect(target.text).toBe("");
		expect(sourcesOf(target)).toEqual([]);
	});

	it("keeps a listed source whose text is absent", () => {
		const target = part(skills.text, [codeMode, skills]);

		stripPart(target, new Set(["core/codemode"]));

		expect(target.text).toBe(skills.text);
		expect(sourcesOf(target)).toContainEqual(codeMode);
	});

	it("ignores parts without sources", () => {
		const target = { text: "You are a test agent." };

		stripPart(target, new Set(["core/codemode"]));

		expect(target).toEqual({ text: "You are a test agent." });
	});

	it("ignores unknown keys", () => {
		const target = part(codeMode.text, [codeMode]);

		stripPart(target, new Set(["core/date"]));

		expect(target.text).toBe(codeMode.text);
	});
});

describe("dropParts", () => {
	const persona = { text: "You are a test agent." };
	const model = { text: "# Your Model\n- Name: Test" };

	it("removes parts that start with a prefix", () => {
		expect(dropParts([persona, model], ["# Your Model"])).toEqual([persona]);
	});

	it("keeps every part when there are no prefixes", () => {
		const parts = [persona, model];

		expect(dropParts(parts, [])).toBe(parts);
	});

	it("matches a prefix after leading whitespace", () => {
		const indented = { text: "  # Your Model\n- Name: Test" };

		expect(dropParts([indented], ["# Your Model"])).toEqual([]);
	});
});
