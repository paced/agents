export type Source = { key: string; text: string };

export type Part = { text: string; metadata?: unknown };

type SourceMetadata = { experimental?: { instructions?: Source[] } };

export const sourcesOf = (part: Part) => {
	return (part.metadata as SourceMetadata | undefined)?.experimental?.instructions;
};

export const setSources = (part: Part, sources: Source[]) => {
	const metadata = part.metadata as {
		experimental: { instructions: Source[] };
	};
	metadata.experimental.instructions = sources;
};

export const stripPart = (part: Part, drop: ReadonlySet<string>) => {
	const sources = sourcesOf(part);
	if (!sources?.length) {
		return;
	}

	const removed = sources.filter(
		(source) => drop.has(source.key) && part.text.includes(source.text),
	);
	if (removed.length === 0) {
		return;
	}

	part.text = removed
		.reduce((text, source) => text.replaceAll(source.text, ""), part.text)
		.replace(/\n{3,}/g, "\n\n")
		.trim();

	setSources(
		part,
		sources.filter((source) => !removed.includes(source)),
	);
};

export const dropParts = (parts: Part[], prefixes: readonly string[]) => {
	if (prefixes.length === 0) {
		return parts;
	}
	return parts.filter((part) => {
		return !prefixes.some((prefix) => part.text.trimStart().startsWith(prefix));
	});
};
