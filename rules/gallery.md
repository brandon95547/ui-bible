# Gallery

A grid of media with a lightbox. Aspect ratios, gutters, lazy loading and keyboard traversal.

Also called: Image List, Image Grid, Masonry, Photo Grid.

## Sizes

| Size | Height | Gap | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Dense | 80px tiles | 4px | — | — | An asset picker where recognition is enough and density is the point. |
| Default | 120–200px tiles | 8px | — | — | The default. Three or four columns on a desktop. |
| Feature | 240px+ tiles | 12px | — | — | A portfolio or a photo set where the images are the content. |
| Mobile | — | 4px | 2 columns | — | Two columns at 375px. Three leaves tiles below the recognition floor. |
| Lightbox image | 80vh max | — | — | 90vw | contain, so the whole image is visible. Cropping the thing the user opened is the one unforgivable bug here. |

## Parts

- **Ratio** (One, applied to all): Square or 4:3, with object-fit: cover. Mixed ratios leave the grid with no alignment in either direction.
- **Gutter** (8px): Tight, so the set reads as one field of images. Card-sized gaps make each tile read as a separate object.
- **Tile radius** (8px): Smaller than a card. A gallery is a grid of content, not a grid of containers.
- **Minimum tile** (80px): Below this a thumbnail stops being recognizable, and the whole point of a grid is recognition before selection.
- **Hover affordance** (Scrim + zoom glyph): A scrim rather than a scale transform, because scaling a tile inside a tight grid overlaps its neighbors.
- **Lightbox** (Modal, contain, 85% scrim): contain, never cover — the whole image is the reason the user opened it.
- **Position counter** ("3 / 6"): The only thing telling the user how far through the set they are, and how much is left.

## Do

- **Crop everything to one ratio.** A uniform grid aligns in both directions and the eye goes to the pictures. A ragged grid spends the reader’s attention on the edges.
- **Give every tile its own description.** It is what a screen-reader user picks from, and what appears when a file fails — which in a set of images happens often enough to matter.
- **Give the lightbox the full modal contract.** Focus trap, Escape to close, arrow keys between images, and focus returning to the thumbnail that opened it.
- **Show a position counter.** "3 / 6" is the only thing telling the user how far in they are and how much is left. Without it a lightbox is a corridor with no end.

## Don’t

- **Do not mix aspect ratios in a uniform grid.** There is no alignment in either direction, and the ragged edges take the attention the images should be getting.
- **Do not use masonry for a picker.** The reading order stops matching the visual order, so keyboard focus jumps around the grid unpredictably.
- **Do not crop inside the lightbox.** The whole image is the reason the user opened it. object-fit: cover there crops the thing they came to see.
- **Do not go below 80px tiles.** A thumbnail smaller than that is a colored square. Recognition before selection is the entire purpose of the grid.

## Accessibility

- The focus ring must be visible against an arbitrary image, which is why it is offset outside the tile rather than drawn on it.
- A selection ring needs both an offset and a ring in the surface color, or it disappears against a light photograph.
- Lightbox controls sit over an unpredictable image and need their own surface or a scrim.
- The hover scrim must be dark enough for the zoom glyph to reach 3:1 against any image beneath it.
- Key Tab: Moves through the tiles in DOM order, which must match the visual order — the reason masonry is a problem.
- Key Enter / Space: Opens the lightbox and moves focus into it.
- Key ← / →: Moves between images inside the lightbox.
- Key Esc: Closes and returns focus to the thumbnail that opened it.
- Key Home / End: Jumps to the first or last image in the lightbox.
- `alt` on Each thumbnail: A real description. In a gallery this is the primary content, not an afterthought.
- `aria-label` on Each tile button: "View: Rollback confirmation dialog". "View image" six times identifies nothing.
- `role="dialog" aria-modal` on The lightbox: With aria-label carrying the current image’s description.
- `aria-live="polite"` on The position counter: Announces movement between images: "3 of 6".
- `<ul> / <li>` on The grid: The count is announced from the markup, which tells a screen-reader user how large the set is before they start.
- Focus: Opening the lightbox traps focus inside it; closing returns focus to the exact thumbnail that opened it, not to the first tile. Arrow traversal inside the lightbox must not move focus out of the dialog.
- The grid announces its size: "list, 24 items". That is what tells a user whether to explore it at all.
- Each tile announces its own description, so the user can choose rather than opening each one in turn.
- Announce the position on every move: "3 of 6". Without it there is no sense of progress through the set.
- Touch: Two columns at 375px — three puts tiles below the recognition floor. Swipe between images in the lightbox, but keep the arrows: swipe alone fails WCAG 2.5.7 and is undiscoverable. Pinch-to-zoom must work inside the lightbox; that is frequently the reason someone opened it.

## Notes

- Mixed aspect ratios, leaving the grid with no alignment anywhere.
- Masonry in a picker, so keyboard focus jumps unpredictably.
- "View image" as the label on every tile.
- object-fit: cover inside the lightbox, cropping the image the user opened.
- Focus returning to the first tile instead of the one that was opened.
- Tiles below 80px, where recognition fails.
- No position counter, so the lightbox has no sense of progress.
- Full-resolution files used as thumbnails.
- Serve thumbnails at roughly twice the tile size, not the full file. A grid of twenty full-resolution photographs is tens of megabytes for pictures shown at 150px.
- Preload the neighboring images when the lightbox opens, so arrow traversal feels instant without preloading the whole set.
- Show a "+12" overflow tile rather than a scrolling grid when the gallery is a preview inside a card.
- For pickers, make selection a ring and opening a separate affordance. Conflating them means every attempt to inspect an image also selects it.
- Keep the lightbox index in the URL. A user who wants to share the third image should be able to.
- Lazy-load everything below the fold with the native attribute and set decoding="async" so decoding does not block scrolling.
- Virtualize past a few hundred tiles. A gallery of a thousand images will otherwise take seconds to lay out.
- Load the full-resolution image only when the lightbox opens, and show the thumbnail scaled up until it arrives.
- Give every tile explicit dimensions. A grid without them reflows continuously as images arrive, which is the worst possible scrolling experience.
