import { describe, expect, it } from "vitest";
import {
	dropPartsOf,
	dropsNothing,
	isRule,
	keepsNothing,
	keepsSystemOnly,
	matches,
	patternsOf,
	select,
	skillsToDrop,
	toolsToDrop,
} from "../src/rules.ts";

describe("matches", () => {
	it.each([
		["core/date", "core/date", true],
		["core/date", "core/*", true],
		["core/date", "*", true],
		["browser_back", "browser_*", true],
		["browser_back", "browser_*_back", false],
		["core/date", "core/dat", false],
		["core/date", "core", false],
		["core/date", "other/*", false],
		["core", "core/*", false],
	])("matches %s against %s as %s", (key, pattern, expected) => {
		expect(matches(key, pattern)).toBe(expected);
	});
});

const keys = ["core/codemode", "core/date", "core/environment"];

describe("select", () => {
	it("strips nothing for an empty drop", () => {
		expect(select({ drop: {} }, keys)).toEqual(new Set());
	});

	it("strips exact sources", () => {
		expect(select({ drop: { sources: ["core/date"] } }, keys)).toEqual(new Set(["core/date"]));
	});

	it("strips by prefix glob", () => {
		expect(select({ drop: { sources: ["core/*"] } }, keys)).toEqual(new Set(keys));
	});

	it("strips the system for drop.system", () => {
		expect(select({ drop: { system: true } }, keys)).toEqual(new Set(keys));
	});

	it("inverts a source allowlist", () => {
		expect(select({ keep: { sources: ["core/date"] } }, keys)).toEqual(
			new Set(["core/codemode", "core/environment"]),
		);
	});

	it("strips no sources for keep without sources", () => {
		expect(select({ keep: { system: true } }, keys)).toEqual(new Set());
	});

	it("ignores unknown keys", () => {
		expect(select({ drop: { sources: ["core/missing"] } }, keys)).toEqual(new Set());
	});
});

describe("patternsOf", () => {
	it("has no patterns for drop.system", () => {
		expect(patternsOf({ drop: { system: true } })).toEqual([]);
	});

	it("unwraps drop sources", () => {
		expect(patternsOf({ drop: { sources: ["a"] } })).toEqual(["a"]);
	});

	it("unwraps keep sources", () => {
		expect(patternsOf({ keep: { sources: ["b"] } })).toEqual(["b"]);
	});

	it("defaults to no patterns", () => {
		expect(patternsOf({ drop: {} })).toEqual([]);
	});
});

describe("dropPartsOf", () => {
	it("unwraps drop parts", () => {
		expect(dropPartsOf({ drop: { parts: ["# Your Model"] } })).toEqual(["# Your Model"]);
	});

	it("has no parts for a sources-only drop", () => {
		expect(dropPartsOf({ drop: { sources: ["core/date"] } })).toEqual([]);
	});

	it("has no parts for keep", () => {
		expect(dropPartsOf({ keep: { sources: ["core/date"] } })).toEqual([]);
	});
});

describe("target predicates", () => {
	it("detects keep.nothing", () => {
		expect(keepsNothing({ keep: { nothing: true } })).toBe(true);
		expect(keepsNothing({ keep: { system: true } })).toBe(false);
		expect(keepsNothing({ drop: { nothing: true } })).toBe(false);
	});

	it("detects drop.nothing", () => {
		expect(dropsNothing({ drop: { nothing: true } })).toBe(true);
		expect(dropsNothing({ keep: { nothing: true } })).toBe(false);
	});

	it("detects keep.system", () => {
		expect(keepsSystemOnly({ keep: { system: true } })).toBe(true);
		expect(keepsSystemOnly({ drop: { system: true } })).toBe(false);
	});
});

describe("isRule", () => {
	it("accepts drop and keep targets", () => {
		expect(isRule({ drop: {} })).toBe(true);
		expect(isRule({ keep: {} })).toBe(true);
		expect(isRule({ drop: { sources: ["core/date"], parts: ["# Your Model"] } })).toBe(true);
	});

	it("rejects legacy and ambiguous shapes", () => {
		expect(isRule(["core/date"])).toBe(false);
		expect(isRule("all")).toBe(false);
		expect(isRule(null)).toBe(false);
		expect(isRule({})).toBe(false);
		expect(isRule({ drop: ["core/date"] })).toBe(false);
		expect(isRule({ drop: {}, keep: {} })).toBe(false);
	});
});

describe("toolsToDrop and skillsToDrop", () => {
	it("unwraps drop targets", () => {
		expect(toolsToDrop({ drop: { tools: ["browser_*"] } })).toEqual(["browser_*"]);
		expect(skillsToDrop({ drop: { skills: ["browser"] } })).toEqual(["browser"]);
	});

	it("has none for keep or unset", () => {
		expect(toolsToDrop({ keep: { sources: [] } })).toEqual([]);
		expect(skillsToDrop({ drop: { sources: [] } })).toEqual([]);
	});
});
