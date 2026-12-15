import { type Part, sourcesOf, stripPart } from "./prompt.ts";
import {
	dropPartsOf,
	dropsNothing,
	isRule,
	keepsNothing,
	keepsSystemOnly,
	matches,
	type Options,
	patternsOf,
	type Rule,
	select,
	skillsToDrop,
	toolsToDrop,
} from "./rules.ts";

export type SystemEvent = {
	readonly agent: string;
	system: Part[];
	tools?: Record<string, unknown>;
};

export type UnmatchedHandler = (pattern: string) => void;

const logUnmatched: UnmatchedHandler = (pattern) => {
	console.warn(`[strip-instructions] "${pattern}" matched nothing`);
};

const makeWarnOnce = (onUnmatched: UnmatchedHandler) => {
	const warned = new Set<string>();

	return (pattern: string) => {
		if (pattern === "*" || warned.has(pattern)) {
			return;
		}
		warned.add(pattern);
		onUnmatched(pattern);
	};
};

const ensureBlankLineAfter = (part: Part) => {
	part.text = `${part.text.replace(/\n+$/, "")}\n`;
};

const dropEmptyParts = (event: SystemEvent) => {
	const kept: Part[] = [];
	let previous: Part | undefined;
	let gap = false;

	for (const part of event.system) {
		if (part.text.trim().length === 0) {
			gap = true;
			continue;
		}
		if (previous && gap) {
			ensureBlankLineAfter(previous);
		}
		kept.push(part);
		previous = part;
		gap = false;
	}

	event.system.splice(0, event.system.length, ...kept);
};

const removeParts = (event: SystemEvent, prefixes: string[], warnOnce: UnmatchedHandler) => {
	if (prefixes.length === 0) {
		return;
	}

	for (const prefix of prefixes) {
		const found = event.system.some((part) => part.text.trimStart().startsWith(prefix));
		if (!found) {
			warnOnce(prefix);
		}
	}

	for (const part of event.system) {
		const dropped = prefixes.some((prefix) => part.text.trimStart().startsWith(prefix));
		if (dropped) {
			part.text = "";
		}
	}
	dropEmptyParts(event);
};

const removeNonSourceParts = (event: SystemEvent) => {
	for (const part of event.system) {
		if (!sourcesOf(part)?.length) {
			part.text = "";
		}
	}
	dropEmptyParts(event);
};

const warnMissingSources = (rule: Rule, keys: readonly string[], warnOnce: UnmatchedHandler) => {
	for (const pattern of patternsOf(rule)) {
		const found = keys.some((key) => matches(key, pattern));
		if (!found) {
			warnOnce(pattern);
		}
	}
};

const stripSources = (event: SystemEvent, rule: Rule, keys: readonly string[]) => {
	const drop = select(rule, keys);
	if (drop.size === 0) {
		return;
	}

	event.system.forEach((part) => {
		stripPart(part, drop);
	});
	dropEmptyParts(event);
};

const dropTools = (event: SystemEvent, patterns: string[]) => {
	if (patterns.length === 0 || !event.tools) {
		return;
	}

	for (const name of Object.keys(event.tools)) {
		if (patterns.some((pattern) => matches(name, pattern))) {
			delete event.tools[name];
		}
	}
};

const skillBlock = /<skill>\s*<id>([^<]+)<\/id>[\s\S]*?<\/skill>\s*/g;

const dropSkills = (event: SystemEvent, ids: string[]) => {
	if (ids.length === 0) {
		return;
	}

	for (const part of event.system) {
		const sources = sourcesOf(part);
		if (!sources) {
			continue;
		}
		for (const source of sources) {
			if (source.key !== "core/skill-guidance") {
				continue;
			}
			const next = source.text.replace(skillBlock, (block, id) => {
				return ids.some((pattern) => matches(id.trim(), pattern)) ? "" : block;
			});
			if (next === source.text) {
				continue;
			}
			part.text = part.text.replace(source.text, next).replace(/\n{3,}/g, "\n\n");
			source.text = next;
		}
	}
};

const warnInvalidRules = (options: Options) => {
	const invalid: string[] = [];
	for (const [agent, rule] of Object.entries(options.agents ?? {})) {
		if (!isRule(rule)) {
			invalid.push(agent);
		}
	}
	if (options.default !== undefined && !isRule(options.default)) {
		invalid.push("default");
	}
	if (invalid.length > 0) {
		console.warn(`[strip-instructions] invalid rule for: ${invalid.join(", ")}`);
	}
};

export const createApply = (options: Options, onUnmatched: UnmatchedHandler = logUnmatched) => {
	const warnOnce = makeWarnOnce(onUnmatched);
	warnInvalidRules(options);

	return (event: SystemEvent) => {
		const candidate: unknown =
			options.agents?.[event.agent] ?? options.agents?.["*"] ?? options.default;
		if (!isRule(candidate)) {
			return;
		}
		const rule = candidate;

		if (keepsNothing(rule)) {
			event.system.splice(0, event.system.length);
			return;
		}
		if (dropsNothing(rule)) {
			return;
		}
		if (keepsSystemOnly(rule)) {
			removeNonSourceParts(event);
		}

		removeParts(event, dropPartsOf(rule), warnOnce);

		const keys = event.system.flatMap((part) => sourcesOf(part)?.map((source) => source.key) ?? []);

    warnMissingSources(rule, keys, warnOnce);
		stripSources(event, rule, keys);
		dropTools(event, toolsToDrop(rule));
		dropSkills(event, skillsToDrop(rule));
	};
};
