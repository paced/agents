export type DropTargets = {
	sources?: string[];
	parts?: string[];
	tools?: string[];
	skills?: string[];
	system?: boolean;
	nothing?: boolean;
};

export type KeepTargets = {
	sources?: string[];
	system?: boolean;
	nothing?: boolean;
};

export type Rule = { drop: DropTargets } | { keep: KeepTargets };

export type Options = {
	default?: Rule;
	agents?: Record<string, Rule>;
};

const toRegExp = (pattern: string) => {
	const source = pattern
		.split("*")
		.map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
		.join(".*");
	return new RegExp(`^${source}$`);
};

export const matches = (key: string, pattern: string) => {
	if (pattern === "*") {
		return true;
	}
	if (!pattern.includes("*")) {
		return key === pattern;
	}
	return toRegExp(pattern).test(key);
};

export const patternsOf = (rule: Rule): string[] => {
	if ("keep" in rule) {
		return rule.keep.sources ?? [];
	}
	if (rule.drop.system) {
		return [];
	}
	return rule.drop.sources ?? [];
};

export const select = (rule: Rule, keys: readonly string[]) => {
	if ("keep" in rule) {
		const allowed = rule.keep.sources;
		if (!allowed) {
			return new Set<string>();
		}
		const matched = keys.filter((key) => allowed.some((pattern) => matches(key, pattern)));
		return new Set(keys.filter((key) => !matched.includes(key)));
	}
	if (rule.drop.system) {
		return new Set(keys);
	}

	const matched = keys.filter((key) =>
		(rule.drop.sources ?? []).some((pattern) => matches(key, pattern)),
	);
	return new Set(matched);
};

export const dropPartsOf = (rule: Rule): string[] => {
	if ("keep" in rule) {
		return [];
	}
	return rule.drop.parts ?? [];
};

export const toolsToDrop = (rule: Rule): string[] => {
	if ("keep" in rule) {
		return [];
	}
	return rule.drop.tools ?? [];
};

export const skillsToDrop = (rule: Rule): string[] => {
	if ("keep" in rule) {
		return [];
	}
	return rule.drop.skills ?? [];
};

export const keepsNothing = (rule: Rule) => {
	return "keep" in rule && rule.keep.nothing === true;
};

export const isRule = (value: unknown): value is Rule => {
	if (typeof value !== "object" || value === null || Array.isArray(value)) {
		return false;
	}

	const record = value as Record<string, unknown>;
	const hasDrop = "drop" in record;
	const hasKeep = "keep" in record;
	if (hasDrop === hasKeep) {
		return false;
	}

	const target = hasDrop ? record.drop : record.keep;
	return typeof target === "object" && target !== null && !Array.isArray(target);
};

export const dropsNothing = (rule: Rule) => {
	return "drop" in rule && rule.drop.nothing === true;
};

export const keepsSystemOnly = (rule: Rule) => {
	return "keep" in rule && rule.keep.system === true;
};
