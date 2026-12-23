// Highlights in a note, for cards on the drawing. Reads the Obsi apps' highlight callouts
// (`> [!quote] 🟡` with the words in ==marks==, a note under them and a ^block id), Highlightr's
// <mark style="background: ..."> and plain ==marks== from the Web Clipper or your own typing.

export interface Highlight {
	text: string;
	/** A fill colour, as #rrggbb. */
	color: string;
	/** Your note under the words, if any. */
	note: string;
	/** The ^block id, so a card can link straight to it. */
	block: string;
}

/** The Obsi apps' highlight colours, by the emoji they write. */
export const OBSI_COLORS: Record<string, string> = {
	"🟡": "#f2c14e",
	"🔴": "#ff6b6b",
	"🟢": "#5bd98c",
	"🔵": "#6aa8ff",
	"🟣": "#b58cff",
	"🟠": "#f0a04b",
};
const YELLOW = OBSI_COLORS["🟡"];

const BLOCK = /\s\^([\w-]+)\s*$/;

function colorIn(text: string): string {
	for (const [emoji, color] of Object.entries(OBSI_COLORS)) if (text.includes(emoji)) return color;
	return YELLOW;
}

/** A CSS colour from Highlightr, as #rrggbb. Its alpha is dropped. */
function cssColor(style: string): string {
	const hex = /#([0-9a-f]{6}|[0-9a-f]{3})(?:[0-9a-f]{2})?\b/i.exec(style)?.[1];
	if (!hex) return YELLOW;
	return `#${hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex}`.toLowerCase();
}

export function parseHighlights(source: string): Highlight[] {
	const lines = source.replace(/\r/g, "").split("\n");
	// Properties and code blocks hold no highlights.
	let start = 0;
	if (lines[0] === "---") {
		const end = lines.indexOf("---", 1);
		if (end > 0) start = end + 1;
	}
	const callouts: Highlight[] = [];
	const inline: Highlight[] = [];
	let fence = "";
	for (let i = start; i < lines.length; i++) {
		const line = lines[i];
		const f = /^\s*(```|~~~)/.exec(line);
		if (f) fence = !fence ? f[1] : f[1] === fence ? "" : fence;
		if (fence || f) continue;
		const head = /^>\s*\[!quote\][+-]?\s*(.*)$/i.exec(line);
		if (head) {
			const words: string[] = [];
			const note: string[] = [];
			let j = i + 1;
			for (; j < lines.length && /^>/.test(lines[j]); j++) {
				const body = lines[j].replace(/^>\s?/, "").trim();
				if (!body) continue;
				const marked = /^==(.*)==$/.exec(body);
				if (marked) words.push(marked[1]);
				// A line of tags only, as the apps write them, is not part of the note.
				else if (!/^(#[^\s#]+\s*)+$/.test(body)) note.push(body);
			}
			let k = j;
			while (k < lines.length && !lines[k].trim()) k++;
			const id = /^\^([\w-]+)\s*$/.exec(lines[k] ?? "");
			// A quote callout with no marks is still a highlight: its words are the quote.
			const text = (words.length ? words : note.splice(0)).join(" ").trim();
			if (text) callouts.push({ text, color: colorIn(head[1]), note: note.join(" "), block: id?.[1] ?? "" });
			i = id ? k : j - 1;
			continue;
		}
		const block = BLOCK.exec(line)?.[1] ?? "";
		for (const m of line.matchAll(/<mark\b([^>]*)>(.*?)<\/mark>|==([^=\n]+?)==/g)) {
			const text = (m[2] ?? m[3] ?? "").trim();
			if (text) inline.push({ text, color: m[2] !== undefined ? cssColor(m[1] ?? "") : YELLOW, note: "", block });
		}
	}
	// The apps write each highlight twice: marked in the text and again as a callout. The callouts have more.
	return callouts.length ? callouts : inline;
}
