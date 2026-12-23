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
