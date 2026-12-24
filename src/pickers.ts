// Small helpers for the pickers: what you picked last comes first, and counts read as plain words.

/**
 * The list with the items whose key is in [recent] moved to the front, in [recent]'s order
 * (newest first). Everything else keeps its place. Keys in [recent] with no item are skipped.
 */
export function recentFirst<T>(items: T[], keyOf: (it: T) => string, recent: string[]): T[] {
	if (!recent.length) return items;
	const rank = new Map(recent.map((k, i) => [k, i]));
	const front: T[] = [];
	const rest: T[] = [];
	for (const it of items) (rank.has(keyOf(it)) ? front : rest).push(it);
	front.sort((a, b) => (rank.get(keyOf(a)) ?? 0) - (rank.get(keyOf(b)) ?? 0));
	return [...front, ...rest];
}

/** [list] with [key] put first, no repeats, at most [max] long. */
export function remember(list: string[] | undefined, key: string, max: number): string[] {
	return [key, ...(list ?? []).filter((k) => k !== key)].slice(0, max);
}

/** "1 box", "3 boxes", "1 highlight", "2 highlights". */
export function count(n: number, one: string, many = `${one}s`): string {
	return `${n} ${n === 1 ? one : many}`;
}

/**
 * The last-picked notes after a file was renamed or moved: a note that moved keeps its place, and so does
 * every note inside a folder that moved. Returns null when nothing changed, so there is nothing to save.
 */
export function renameNotes(notes: Record<string, string>, from: string, to: string): Record<string, string> | null {
	let changed = false;
	const out: Record<string, string> = {};
	for (const [job, path] of Object.entries(notes)) {
		const next = path === from ? to : path.startsWith(from + "/") ? to + path.slice(from.length) : path;
		if (next !== path) changed = true;
		out[job] = next;
	}
	return changed ? out : null;
}
