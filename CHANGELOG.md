# What's new

## 0.13.0 (31 Dec 2026)

**A shorter command list.** The plugin's own commands are down to Open the guide, Show my hotkeys and Practice the keys. The drawing commands stay as they were, and the one-by-one ones stay hidden until you turn on Show one-by-one commands.

Removed from the command palette, and how to reach each now (a hotkey you set on one of these stops working):

- Skip this practice step, Stop the practice: the Skip and Stop buttons on the practice card.
- Export all settings and keys, Import all settings and keys: Export everything and Import everything in Settings → Pen presets → Share.
- Show what's new: the What's new button in Settings, next to Guide and Practice. It still opens by itself after an update.

## 0.12.0 (31 Dec 2026)

**No mouse needed.**

- A drawing opened with Ctrl+Tab takes your keys at once.
- In an empty drawing, Tab puts a first box in the middle, ready to type in.
- Leader M A picks the arrows of the selected shapes. Also a command: "Select the arrows of the selected shapes".
- Escape in a leader sub-menu goes back one menu.
- The practice card: new commands "Skip this practice step" and "Stop the practice". Sidebar Jump's "Jump to the pop-up" reaches the card.
- Settings keep your place after you add or remove a sequence, a preset, a stamp or a macro.
- What's new and the guide open at the top, and the arrow keys and Page Down read them.
- "Paste a list as a mind map" and "Highlights from a note as cards" land in the middle of the view when the mouse is not in it.

## 0.11.0 (24 Dec 2026)

- In the command palette every command starts with what it does, like "Use pen colour 1" and "Use the rectangle tool". The menus, the bar and the guide keep the short names, and your hotkeys stay as they were.
- "What's new" is now "Show what's new" in the command palette.
- Sidebar Jump steps through My hotkeys one command at a time and jumps between groups, moves across the guide's leader menu cards, and jumps between releases in What's new.

## 0.10.0 (24 Dec 2026)

**Highlights from a note as cards.** Press leader, N, H, or pick it from the ⚡ menu. Type part of a note's name: notes with highlights come first. Each highlight becomes a card in its own colour, with your note under it. Click a card's link to go back to those words in the note. It reads the highlights of the Obsi apps (the colours too), the Web Clipper and Highlightr.

**Find a box by its words.** Suggested key `Alt+Shift+Z`, or the ⚡ menu. Type a few words, and the box that holds them is selected and scrolled into view.

**Pickers remember.** The note pickers (link a note, map to a note, highlights as cards, image to a note) put the note you picked last time for that job first, marked "Last used". The command picker puts the commands you picked before first and shows each one's keys on the right, like the command palette.

**Pickers say what to do.** Every picker shows its keys at the bottom and says so when nothing matches. Find a box shows how many boxes there are. An empty drawing or a note with no highlights says how to make one.

## 0.9.5 (21 Dec 2026)

**A menu button in the bottom bar.** Click ⚡ at the left of the bar. A menu opens with every action. You do not have to remember a key.

**Paste a list as a mind map, from the menu.** Copy a bullet list. Click ⚡, then "Paste a list as a mind map". It is second in the menu.

**Clean text in the boxes.** A pasted list loses its Markdown marks: no **, `, $ or link brackets. Simple math becomes plain text: $\rightarrow$ becomes →, x^2 becomes x², \times becomes ×.

## 0.9.4 (13 Dec 2026)

**Works with Excalidraw 2.30.** The new Excalidraw changed the names of its bottom row and its right-hand tool column. The preset bar could not find its place, so it floated in the wrong spot. Now the bar sits in the bottom row again, beside zoom and undo. The ⚡ button (phones and tablets) is back in the right-hand tool column. Older Excalidraw versions still work.

## 0.9.3 (8 Dec 2026)

**Side bars keep their keys after Alt+Tab.** After you switch windows, the cursor can land on the bare page while a drawing is the active tab. The drawing then took keys like J and K, even though you were working in a side bar. Now a key on the bare page goes to the drawing only if the drawing had the keyboard last.

## 0.9.2 (7 Dec 2026)

**Keys go where your keyboard is.** Before, a drawing in the active tab took keys like G, R and D, even when you were in Settings, a side bar, a menu or a pop-up. G showed "Select something else, then repeat", and other plugins did not get the key. Now the drawing keys work only when the drawing has the keyboard. Settings, side bars, menus and other plugins get their keys again.

## 0.9.1 (15 Nov 2026)

**Line up never piles boxes.** If lining up would put a box on another box, or too close to it, the box moves down (or right) until there is a clear gap. Select three boxes and line up their left edges: you get a neat column.

**Arrows stay correct after a line up.** Before, an arrow could end up inside a box when two boxes came very close.

![Three boxes lined up into a column](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.9.1/docs/media/0.9.1-lineup.png)

**Shift works in the leader menu.** The menu shows capital letters, so you may press Shift. Now Shift+L means L.

**Practice is clearer.** Each key shows on its own, big, with "then" between. The ` key says where it is (left of 1). On a phone, the tidy step now counts even when the map is already tidy.

![The practice card](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.9.1/docs/media/0.9.1-practice.png)

## 0.9.0 (15 Nov 2026)

**A list becomes a mind map, and back.** Copy a bullet list from any note. In a drawing, press leader, N, V. Each item becomes a box, joined to the item it sits under. Leader, N, Y copies a map as a list. Leader, N, I puts the list in a note.

**Edit a map like an outline.** Select a box. Alt+Up and Alt+Down move it among its siblings. Alt+Left moves it up a level. Alt+Right moves it under the box above. The map tidies itself after each move.

![A list becomes a mind map](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.9.0/docs/media/0.9.0-listmap.gif)

**Arrows go around boxes.** When a box sits between two shapes, a new arrow goes under or over it, not through it.

![An arrow goes around a box](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.9.0/docs/media/0.9.0-around.gif)

**One look for the whole drawing.** Leader, K, L. Pick one of five looks. All boxes, lines and text change in one step. One Ctrl+Z undoes it.

![Pick a look](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.9.0/docs/media/0.9.0-looks.gif)

**Also new**

- **Fold all** (leader, N, Z) and **open all** (leader, N, O) for a whole mind map.
- **Label an arrow**: select it, then leader, R, L. You type the label at once.
- **Export everything** and **Import everything** in Settings, Share. One file holds all your settings, keys, presets and stamps. Use it to move to a new computer.
- **Lighter on your computer.** The plugin does almost no work when no drawing is open or Obsidian is in the background. Big drawings (1,500 shapes) stay fast.

## 0.8.1 (15 Nov 2026)

- Folding one box now says "Folded 1 box", not "1 boxes".

![Folded 1 box](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.8.1/docs/media/0.8.1-fold.png)

## 0.8.0 (15 Nov 2026)

**Tidy and fold a mind map.** Leader, N, T spaces out the whole map so no branch overlaps another. Leader, N, F hides the boxes under a box and shows a +3. The same key shows them again.

![Tidy and fold a mind map](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.8.0/docs/media/0.8.0-mindmap.gif)

**Layouts.** Select some shapes, then leader, L, L. Pick a flowchart, timeline, kanban board or 2×2 grid.

![Flowchart and kanban](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.8.0/docs/media/0.8.0-layouts.gif)

**Arrows follow a mouse drag.** Drag a shape, and the arrows this plugin laid are drawn again from the sides that now face each other. One Ctrl+Z still undoes the drag.

![Arrows follow a drag](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.8.0/docs/media/0.8.0-drag.gif)

**Learn the keys as you go.** Click a toolbar or style button that has a key, and a short note shows the key. Three times for each, then it stops.

![Key coach](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.8.0/docs/media/0.8.0-coach.gif)

**Practice.** Run **Practice the keys** for a two-minute lesson in a new drawing. Each step checks itself.

![Practice](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.8.0/docs/media/0.8.0-practice.gif)

**Phones and tablets.** One ⚡ button in the drawing's top row has every action, with the same names as the leader menu. It repeats nothing that Excalidraw's own bar has, and it takes no room from the drawing. Without a keyboard, the plugin keeps to a light version: 23 commands and a short settings page. Turn on **I use a keyboard on this device** to get everything on that device.

![The one button on a phone](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/0.8.0/docs/media/0.8.0-phone.gif)

**Also new**

- **Copy as an image**: leader, Y, I. **Put in a note**: leader, Y, N saves a PNG and adds it to the end of a note.
- **Key sets**: the first-start popup and Settings, Keys can give keys to only the basics, or to the leader key only.
- **What's new**: after an update, this list opens in a tab. Turn it off in Settings, Keys.
- Release notes on GitHub show the same list, with pictures.

![What's new tab](https://raw.githubusercontent.com/Virus7976/excalidraw-hotkeys/main/docs/media/0.8.0-whatsnew.png)

## 0.7.1 (14 Nov 2026)

- **Use suggested keys** skips any key that another command already uses. Your own keys stay yours.

## 0.7.0 (14 Nov 2026)

- **Mind map.** Tab adds a child, Shift+Tab adds a sibling. The new box gets an arrow and opens for typing.
- **Line up and spread** knows about text. A loose label next to a shape moves with that shape. A frame moves with everything in it.
- **Smooth moves.** Line up, spread, swap, grid and same size glide into place. Fast key presses never get lost.
- **Arrows look hand-placed.** They leave from the sides that face each other, with a soft curve. New setting **Arrow style**: curved, straight, elbow, or the same as the pen.
- **New keys:** sketchiness, round or sharp corners, arrow shape, change shape, connect two shapes, copy and paste a style, select similar, same size, tidy grid, swap, rotate, flip, lock and unlock, link to a note, wrap in a frame, next and previous frame.
- **Stamps.** Save a group of shapes and drop it again with one key.
- **Macros.** Record a few steps and play them back with one key.
- **Recent colours** on the bar and in the leader menu.
- **Your own buttons** on the preset bar.
- **Share presets.** Export them to a file and import them in another vault.
- **Hex colours** in search: type `#e03131`.
- The preset bar sits in Excalidraw's own bottom row.
- **Guide.** Opens after the first-start popup. Also: leader key, then `?`.

## 0.6.1 (14 Nov 2026)

- New demo GIF. Search understands short forms. Clearer preset names.

## 0.6.0 (14 Nov 2026)

- **Repeat key** does your last change again on a new selection.
- **Line up and spread** in the leader menu.
- Change the leader menu in Settings, and add any command to it.
- **Preset bar** at the bottom of the drawing.

## 0.5.0 (14 Nov 2026)

- First-start popup with suggested keys.
- **Key panel** shows what each key does while you hold it.
- **Pen presets**, the **leader key**, move between shapes with Shift+WASD, and smart search.

## 0.4.0 (14 Nov 2026)

- Tool letters work only inside a drawing, so they never block typing in notes.
- Tool keys take any key or combo.

## 0.3.0 (14 Nov 2026)

- One-hand keys. Colour keys change the selection, or the pen when nothing is selected.
- Shift goes back on cycle keys. Settings on their own pages.

## 0.2.0 (14 Nov 2026)

- First public version: colour, width, style, duplicate and zoom keys, and the hotkey list.
