import { test } from "node:test";
import assert from "node:assert/strict";
import { commandLabel } from "../test-out/names.mjs";

test("palette names start with what they do", () => {
	assert.equal(commandLabel("Pen colour 3"), "Use pen colour 3");
	assert.equal(commandLabel("Fill colour 8"), "Use fill colour 8");
	assert.equal(commandLabel("No line (pen colour 0)"), "Remove the line (pen colour 0)");
	assert.equal(commandLabel("No fill (fill colour 0)"), "Remove the fill (fill colour 0)");
	assert.equal(commandLabel("More see-through"), "Make it more see-through");
	assert.equal(commandLabel("Line style dashed"), "Set line style to dashed");
	assert.equal(commandLabel("Line width extra bold"), "Set line width to extra bold");
	assert.equal(commandLabel("Font size up (small, medium, large, very large)"), "Make the font bigger (small, medium, large, very large)");
	assert.equal(commandLabel("Font size down"), "Make the font smaller");
	assert.equal(commandLabel("Font size very large"), "Set font size to very large");
	assert.equal(commandLabel("Font hand-drawn"), "Set font to hand-drawn");
	assert.equal(commandLabel("Zoom preset 2"), "Use zoom preset 2");
	assert.equal(commandLabel("Same width and height"), "Make the same width and height");
	assert.equal(commandLabel("Round or sharp corners"), "Switch between round and sharp corners");
	assert.equal(commandLabel("New connected box (mind map)"), "Add a connected box (mind map)");
	assert.equal(commandLabel("New box beside (mind map)"), "Add a box beside (mind map)");
	assert.equal(commandLabel("Highlights from a note as cards"), "Make cards from a note's highlights");
});

test("tools read as using the tool, keeping what is in brackets", () => {
	assert.equal(commandLabel("Tool: Rectangle"), "Use the rectangle tool");
	assert.equal(commandLabel("Tool: Laser pointer"), "Use the laser pointer tool");
	assert.equal(commandLabel("Tool: Hand (move the view)"), "Use the hand tool (move the view)");
});

test("names that already start with a verb are kept, and ', back' stays at the end", () => {
	for (const n of ["Line up left edges", "Fit box to text", "Cycle line style (solid, dashed, dotted)", "Delete the selection", "Turn start arrowhead on or off", "Find a box by its words"]) {
		assert.equal(commandLabel(n), n);
	}
	assert.equal(commandLabel("Cycle font (hand-drawn, normal, code), back"), "Cycle font (hand-drawn, normal, code), back");
	assert.equal(commandLabel("More opaque, back"), "Make it more opaque, back");
});
