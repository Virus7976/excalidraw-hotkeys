import { test } from "node:test";
import assert from "node:assert/strict";
import { count, recentFirst, remember } from "../test-out/pickers.mjs";

const id = (s) => s;

test("recentFirst puts recent keys first, newest first, and keeps the rest in place", () => {
	assert.deepEqual(recentFirst(["a", "b", "c", "d", "e"], id, ["d", "b"]), ["d", "b", "a", "c", "e"]);
});

test("recentFirst skips recent keys that have no item", () => {
	assert.deepEqual(recentFirst(["a", "b", "c"], id, ["gone", "c"]), ["c", "a", "b"]);
});

test("recentFirst with nothing recent returns the list as it was", () => {
	const list = ["x", "y"];
	assert.equal(recentFirst(list, id, []), list);
});

test("recentFirst works on objects by their key", () => {
	const files = [{ path: "A.md" }, { path: "B.md" }, { path: "C.md" }];
	assert.deepEqual(recentFirst(files, (f) => f.path, ["C.md"]).map((f) => f.path), ["C.md", "A.md", "B.md"]);
});

test("remember puts the key first, drops its old place and caps the length", () => {
	assert.deepEqual(remember(["a", "b", "c"], "b", 8), ["b", "a", "c"]);
	assert.deepEqual(remember(["a", "b", "c"], "z", 3), ["z", "a", "b"]);
	assert.deepEqual(remember(undefined, "a", 8), ["a"]);
});

test("count says one or many", () => {
	assert.equal(count(1, "box", "boxes"), "1 box");
	assert.equal(count(0, "box", "boxes"), "0 boxes");
	assert.equal(count(3, "highlight"), "3 highlights");
	assert.equal(count(1, "highlight"), "1 highlight");
});

test("renameNotes follows a renamed note or folder, and says when nothing moved", async () => {
	const { renameNotes } = await import("../test-out/pickers.mjs");
	assert.deepEqual(renameNotes({ link: "A/x.md", list: "B.md" }, "A/x.md", "A/y.md"), { link: "A/y.md", list: "B.md" });
	assert.deepEqual(renameNotes({ link: "A/x.md", image: "AB/z.md" }, "A", "C"), { link: "C/x.md", image: "AB/z.md" });
	assert.equal(renameNotes({ link: "A/x.md" }, "Q.md", "R.md"), null);
	assert.equal(renameNotes({}, "Q.md", "R.md"), null);
});
