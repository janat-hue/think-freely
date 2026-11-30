# Item sizing — 30 November 2026

Select Move items, then choose an item. Use its corner handle, Smaller/Larger,
Size (%) plus Apply size, Reset size, or +/−/0 while the canvas has focus.
Sizing preserves the centre and aspect ratio and is bounded to 20–500%.

Desktop Chromium checks:

- Add a skier from People; enlarge it with Larger and the corner handle.
- Move the enlarged character and undo the handle resize in one step.
- Set a sticky note to 160% and a linked image to 50% using Apply size.
- Export a PNG and an editable project; reload and reopen the project.
  The note's 160% and image's 50% are restored with their visible sizes.
- Selection borders and handles are DOM overlays, outside PNG/room snapshots.

Node tests exercise mouse/touch resize gestures, capture cancellation, one-step
undo state, limits, keyboard controls, unchanged browser zoom modifiers and
scale persistence for text, notes, images and media cards. Earlier pointer,
seasonal catalogue, media and room tests remain in the suite.

Physical iPad/iOS Safari, assistive technology, live media playback at different
sizes and microphone behavior were not retested. Very large items may extend
past the canvas; the size controls remain available to shrink them. Brush size
continues to control drawing strokes separately from item size.
