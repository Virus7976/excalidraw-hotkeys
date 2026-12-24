// Names for the command palette. Obsidian shows "Excalidraw Hotkeys: <name>", so each starts with what it does.
// The menus, the guide and the bar keep the short names ("Pen colour 1" under Colours); only the palette and
// Obsidian's Hotkeys tab get these.

const RULES: [RegExp, (m: RegExpExecArray) => string][] = [
	[/^Tool: (.+?)( \(.*\))?$/, (m) => `Use the ${m[1].toLowerCase()} tool${m[2] ?? ""}`],
	[/^(Pen|Fill) colour (\d+)$/, (m) => `Use ${m[1].toLowerCase()} colour ${m[2]}`],
	[/^No line( \(.*\))?$/, (m) => `Remove the line${m[1] ?? ""}`],
	[/^No fill( \(.*\))?$/, (m) => `Remove the fill${m[1] ?? ""}`],
	[/^More (.+)$/, (m) => `Make it more ${m[1]}`],
	[/^Line style (.+)$/, (m) => `Set line style to ${m[1]}`],
	[/^Line width (.+)$/, (m) => `Set line width to ${m[1]}`],
	[/^Font size up( \(.*\))?$/, (m) => `Make the font bigger${m[1] ?? ""}`],
	[/^Font size down( \(.*\))?$/, (m) => `Make the font smaller${m[1] ?? ""}`],
	[/^Font size (.+)$/, (m) => `Set font size to ${m[1]}`],
	[/^Font (.+)$/, (m) => `Set font to ${m[1]}`],
	[/^Zoom preset (\d+)$/, (m) => `Use zoom preset ${m[1]}`],
	[/^Same (.+)$/, (m) => `Make the same ${m[1]}`],
	[/^Round or sharp corners$/, () => "Switch between round and sharp corners"],
	[/^New connected box(.*)$/, (m) => `Add a connected box${m[1]}`],
	[/^New box beside(.*)$/, (m) => `Add a box beside${m[1]}`],
	[/^Highlights from a note as cards$/, () => "Make cards from a note's highlights"],
];

/**
 * The palette name for an action: "Pen colour 1" → "Use pen colour 1", "Tool: Rectangle" → "Use the rectangle
 * tool". A name that already starts with what it does is kept. ", back" (the Shift version) stays at the end.
 */
export function commandLabel(name: string): string {
	const back = name.endsWith(", back");
	const base = back ? name.slice(0, -", back".length) : name;
	for (const [re, make] of RULES) {
		const m = re.exec(base);
		if (m) return make(m) + (back ? ", back" : "");
	}
	return name;
}
