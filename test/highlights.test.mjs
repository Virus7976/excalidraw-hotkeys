import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHighlights } from "../test-out/highlights.mjs";

const OBSI = `---
title: A talk
highlights: 2
---

# A talk

[12:04](https://x) Some text with ==the first words== in place.

## Highlights

> [!quote] 🟢 [12:04](https://youtu.be/x?t=724)
> ==the first words==
>
> My own note.
>
> #idea #later

^h-abc1

> [!quote] 🔵 p. 12
> ==line one==
> ==line two==

^h-def2
`;

test("reads the Obsi apps' callouts, with colour, note and block id", () => {
	assert.deepEqual(parseHighlights(OBSI), [
		{ text: "the first words", color: "#5bd98c", note: "My own note.", block: "h-abc1" },
		{ text: "line one line two", color: "#6aa8ff", note: "", block: "h-def2" },
	]);
});

test("plain marks and Highlightr marks, with a block id on the line", () => {
	const note = "Intro ==one== and <mark style=\"background: #FFB8EBA6;\">two</mark> ^blk\n```\n==code==\n```\n";
	assert.deepEqual(parseHighlights(note), [
		{ text: "one", color: "#f2c14e", note: "", block: "blk" },
		{ text: "two", color: "#ffb8eb", note: "", block: "blk" },
	]);
});

test("a quote callout with no marks uses its words", () => {
	assert.deepEqual(parseHighlights("> [!quote] 🔴\n> Just a quote\n")[0], { text: "Just a quote", color: "#ff6b6b", note: "", block: "" });
});

test("properties hold no highlights", () => assert.deepEqual(parseHighlights("---\na: ==x==\n---\nnone"), []));

const DEFAULT_SHAPE = `---
title: An article
---

# An article

> ==🟢the first words== [↗](https://example.com/a#x) #idea

^hl-aaa1

> ==🔵the second words== [Chapter 7 ↗](https://example.com/b)

My own note.

It goes on here #later

> [!context] Context
> What the AI said about it.

^hl-bbb2

> ==🟣a timed one==
> [12:04](https://youtu.be/x?t=724)

\\# not a heading, my note

**Context:** Some context. ^hl-ccc3
`;

test("reads the apps' default shape: colour from the emoji, note from the paragraphs, block id", () => {
	assert.deepEqual(parseHighlights(DEFAULT_SHAPE), [
		{ text: "the first words", color: "#5bd98c", note: "", block: "hl-aaa1" },
		{ text: "the second words", color: "#6aa8ff", note: "My own note. It goes on here #later", block: "hl-bbb2" },
		{ text: "a timed one", color: "#b58cff", note: "# not a heading, my note", block: "hl-ccc3" },
	]);
});

test("a default-shape quote with no block id keeps no note and swallows nothing", () => {
	const note = "> ==🔴red words== [↗](https://x)\n\nA paragraph that is not a note.\n\n## Next\n";
	assert.deepEqual(parseHighlights(note), [{ text: "red words", color: "#ff6b6b", note: "", block: "" }]);
});

test("a plain quote with marks from the Web Clipper is not the apps' shape", () => {
	const note = "> a quote with ==marked words== in it\n\nand ==more== here\n";
	assert.deepEqual(parseHighlights(note), [
		{ text: "marked words", color: "#f2c14e", note: "", block: "" },
		{ text: "more", color: "#f2c14e", note: "", block: "" },
	]);
});
