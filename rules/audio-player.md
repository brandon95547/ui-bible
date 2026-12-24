# Audio Player

Playback for sound with no picture. The waveform is the content, the list is the hard case, and one clip plays at a time.

Also called: Waveform, Waveform Player, Sound Player, Voice Preview, Audio Scrubber.

## Sizes

| Size | Height | Padding | Radius | Icon | Gap | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Row | 28px | — | — | 28px play | 8px | — | — | — | 44px on coarse pointers | One cell of a list row. Play, waveform, one time label — nothing else. |
| Full | 64px waveform | 16px | 12px | 48px play | — | — | — | — | — | One per view, when the clip is why the page exists. |
| Bars (row) | — | — | — | — | — | — | 48 | 72 | — | Roughly one per 3–4px of width. Fewer at narrow widths, never more. |
| Bars (full) | — | — | — | — | — | — | 96 | 120 | — | Enough to resolve a phrase; more is a smear at any realistic width. |
| Play button | 28px row · 48px full | — | — | — | — | — | — | — | — | Filled with the accent. It is the only affordance that is never ambiguous. |
| Time | — | — | — | — | — | 13px | 36px row · none full | — | — | Fixed width in a row so the waveform does not resize as the clock counts. |

## Parts

- **Waveform** (64px full · 28px row): The content surface. Below about 24px the peaks stop resolving into a shape and it is a textured bar; above 80px it is an instrument panel in a page that is not one.
- **Bar count** (96–120 full · 48–72 row): Derived from width, not fixed: bars narrower than 1px alias into a gray smear. Roughly one bar per 3–4px of width.
- **Played fill** (accent): The only state that must be readable across forty rows at a glance. It answers "which one is playing?", which is why it takes the accent rather than a neutral.
- **Playhead** (1.5px, foreground): Drawn only once position > 0. At 0:00 it is a stray tick on the left edge of every idle row.
- **Transport** (48px full · 28px row): The play button is the one control that must never wait for anything — not for peaks, not for metadata.
- **Time** (tabular-nums): Two labels in the full player, one in a row. Proportional digits make the readout jitter on every tick.
- **Secondary controls** (Mute, speed, ±10s): Full player only. In a row they would be 20px targets in a dense table, so they are dropped rather than shrunk.

## Do

- **Draw a shape before you have the real one.** A shape seeded from the URL is deterministic, arrives instantly, and reads as audio. An empty row while forty files decode reads as broken.
- **Name the track in every label.** Forty buttons that all announce "Play" are forty identical rows to a screen reader. "Play Arthur" is the row.
- **Make the waveform a real slider.** A canvas cannot take focus and has no value. role="slider" with arrow keys is what stops the scrubber being mouse-only.
- **Stop the others when one starts.** Two clips over each other is never intended, and a list makes it one click away. Keep the registry in the component, not in each list.

## Don’t

- **Do not decode every row on page load.** Peaks require the whole file. Forty three-megabyte tracks is a hundred megabytes fetched to draw pictures nobody has looked at yet.
- **Do not put native controls in a list.** 54px of chrome per row, a different look in every browser, no exclusivity, and no way to theme the one element the reader is comparing across rows.
- **Do not shrink the full player to fit a row.** Mute, speed and skip at row height are 20px targets in a dense table. A control too small to hit is worse than one that is not there.
- **Do not show 0:00 as a row’s only label.** A column of zeroes tells the reader nothing. Before playback the one label is the duration; after it starts, the position.
- **Do not block play on the waveform.** Peaks are decoration for the first second and content afterward. A play button that waits for a decode is a player that feels broken on a slow connection.

## Accessibility

- The played and unplayed halves of the waveform must differ by more than hue — the split is what tells a reader where they are, and it is the first thing to disappear for a color-blind user.
- Unplayed bars still need 3:1 against the row background. Bars drawn at 15% alpha look elegant and vanish on a projector.
- The playhead is a 1.5px line: it needs the strongest foreground in the palette, not a mid-gray.
- The focus ring goes on the scrubber itself, not on a wrapper — the wrapper is usually the full row and the ring then describes the wrong thing.
- Key Space / Enter: Toggle playback when the scrubber or the play button has focus.
- Key ← / →: Seek by five seconds. ↑ / ↓ do the same, since a slider is expected to answer both axes.
- Key Shift + ← / →: Seek by thirty seconds — the coarse pass through a long clip.
- Key Home / End: Jump to the start, or to the last second rather than to the end event.
- Key Tab: Play button, then scrubber, then the secondary controls. Two stops per row, not seven.
- `role="slider"` on The waveform: It is a canvas or a stack of spans: without this it has no role, no value and no keyboard.
- `tabindex="0"` on The waveform: Neither a canvas nor a div is focusable by default, so the scrubber is mouse-only until this is set.
- `aria-valuenow / aria-valuetext` on The waveform: "0:42 of 3:34". A bare percentage conveys nothing about a clip.
- `aria-label` on Play and the scrubber: Include the track name. In a list the bare verb is repeated for every row.
- `aria-disabled` on The scrubber with no source: Disabled rather than absent, so its position in the row is stable.
- Focus: The play button and the scrubber are two tab stops per player; the secondary controls exist only on the full player, so a list never costs more than two stops per row. Focus must survive a re-render — a list that rebuilds its rows while one is playing has to move the live player into the new node rather than recreate it, or the keyboard user loses both the control and the audio.
- Announce the clip with its length: "Arthur, audio, 26 seconds". A row that announces only "Play" is indistinguishable from the thirty-nine below it.
- Never announce elapsed time continuously. A live region on the clock is the fastest way to make a player unusable.
- Audio-only content needs a transcript to satisfy 1.2.1. For generated speech that is free — it is the script you sent to the model.
- Touch: The play button is 28px in a row for density and gets a 44px ::after overlay on coarse pointers, per the touch-target rule. The waveform is already at least 44px wide and is the seek target, so it needs no expansion — but it must not be the whole row, or a tap meant to select the row scrubs the audio instead.

## Notes

- Decoding every row on page load, which turns a list into a hundred-megabyte download.
- Rebuilding players when a list re-renders, leaving orphans that keep playing and keep silencing the next clip.
- A waveform with no role, no tabindex and no keys — a scrubber only a mouse can reach.
- aria-valuenow as a bare percentage, so a screen reader announces "34" for a position.
- Native <audio controls> in a table, which is unstyleable, differently sized in every browser, and happy to play four clips at once.
- A play button that waits for the decode, so the first press appears to do nothing.
- Unplayed bars at 15% alpha: elegant on the designer’s monitor, invisible on a projector.
- Show the duration before playback and the position after it. In a row that is one label doing two jobs, and it is the difference between a list you can read and a column of zeroes.
- Seed the placeholder shape from the source URL, never from a random number: the same clip must look the same on every render, or the shape stops being an identifier.
- Take the duration from your own API when you have it. It makes the row scrubbable before the media loads, and the media’s own duration overrides it on arrival.
- Draw the playhead only once playback has moved. At zero it is a tick on the left edge of every idle row.
- For generated speech, publish the script as the transcript. It satisfies 1.2.1 for free and is usually what the user wants to copy anyway.
- Peaks require the entire file: fetch, arrayBuffer, decodeAudioData. That is the one expensive thing in this component and the only one worth designing around.
- Share a single AudioContext across every player. Browsers cap them at around six, and a list of rows exhausts that on its own.
- preload="none" for lazy rows, then "metadata" on first interest. "auto" in a list will saturate the connection before anyone presses play.
- Redraw on timeupdate — about four times a second — not on requestAnimationFrame. A playhead does not need 60fps and a list of canvases certainly does not.
- Cache decoded peaks by URL. Scrolling a list back and forth otherwise re-downloads and re-decodes the same files.
- Size the canvas by devicePixelRatio and redraw on resize, or the bars are soft on every retina display.
