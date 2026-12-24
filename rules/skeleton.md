# Skeleton

A placeholder shaped like the content that is coming. It only works if it matches — a skeleton that is the wrong shape makes the page jump exactly when the user starts reading.

Also called: Shimmer, Placeholder, Ghost Loading.

## Sizes

| Size | Height | Radius | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Caption line | 10px | 4px | — | 60% | Metadata and timestamps. |
| Body line | 12px | 4px | — | 100% | Paragraph text. Last line at ~62%. |
| Heading | 20px | 4px | — | 70% | Card and section titles. |
| Avatar | 20–40px | full | — | — | Matches the real avatar size exactly. |
| Button | 36px | 8px | 72px | — | Keeps the control radius so the shape is recognizable. |
| Thumbnail | 56–96px | 8px | — | — | Match the aspect ratio, not just the height. |

## Parts

- **Block height** (Matches the line box): A 14px line with 1.4286 line-height occupies 20px. Use 12px for the bar so it reads as text without inflating the row.
- **Block width** (60–90% of plausible): Vary the widths. A stack of identical full-width bars reads as a chart, not as text.
- **Radius** (Matches the real element): 4px for text, full for avatars and badges, 8px for buttons. The silhouette is most of what sells it.
- **Fill** (--ds-layer-active): An alpha layer, so the same skeleton works on a card, a dialog and the page canvas without a second token.
- **Shimmer** (1.6s linear, 200% sweep): Slow and low-contrast. A fast, high-contrast shimmer is a photosensitivity risk and reads as urgency where none exists.
- **Delay** (200ms before showing): Below this the skeleton appears and vanishes within a frame or two, which looks like a rendering bug.

## Do

- **Vary the line widths.** Real paragraphs do not end flush. A last line at about 62% is what makes a block of bars read as text rather than as a bar chart.
- **Delay by 200ms.** Most requests finish faster. Without the delay, every fast response produces a flash of gray that users read as a bug rather than as speed.
- **Render the same number of items you expect.** Three skeleton cards then eight real ones is a jump. Use the last known count, or the page size, so the container height barely changes.
- **Put aria-busy on the region, not each block.** One announcement — "loading" — then the content. Twelve aria-labeled rectangles is noise that tells the user nothing they can act on.

## Don’t

- **Do not use a generic gray box.** A single rectangle where a structured card will appear gives no shape information and guarantees a jump. It is a spinner with extra layout shift.
- **Do not shimmer aggressively.** A fast, high-contrast sweep is visually noisy, reads as urgency, and is a photosensitivity concern. 1.6s and a low-contrast highlight is the ceiling.
- **Do not skeleton the whole page.** The header, the navigation and the page title are already known. Skeletoning them makes the entire application appear to reload on every navigation.
- **Do not animate the skeleton in.** The skeleton slides in, then the content fades in on top. That is two animations to show one piece of data, and it adds delay to something already late.

## Accessibility

- Skeletons carry no information, so they are exempt from text contrast. They should still be visible — an invisible skeleton is an empty page.
- The shimmer must not exceed a 3:1 luminance swing, or it counts as a flash for photosensitive users.
- Keep the fill distinguishable from both the surface and the eventual content, so the transition to real data is obvious.
- Key Tab: Skips skeletons entirely — they are never focusable.
- Key Tab (after load): Focus must not be lost when the skeleton is replaced. Keep it on a stable ancestor.
- `aria-hidden="true"` on Each skeleton block: They are decorative. Individually announcing them is pure noise.
- `aria-busy="true"` on The loading region: One flag for the whole region, removed when the content lands.
- `aria-live="polite"` on A status region: Optional. "Loading projects" then "12 projects loaded" is the useful pair.
- `role="status"` on The wrapper: Only when you want an announcement. A silent aria-busy region is usually enough.
- Focus: Never move focus when the skeleton is replaced. If focus was on a filter input, it must still be there when the results arrive — otherwise the user is thrown back to the top of the page mid-task.
- A screen-reader user gets nothing from a skeleton. Announce the state change once: "Loading" on entry, and the result count on completion.
- Do not put text inside a skeleton. "Loading…" written into a gray bar is announced along with everything else and adds nothing.
- Keep the DOM structure stable. Replacing the whole subtree can move the screen reader’s virtual cursor back to the top of the page.
- Touch: Skeletons are not interactive. Make sure the real content does not become tappable before it is fully rendered — a card that gains a link mid-animation causes mis-taps.

## Notes

- Rendering the skeleton immediately, so every fast request produces a flash of gray.
- A skeleton whose dimensions do not match the content, which turns a loading state into a layout shift.
- Leaving the shimmer running under prefers-reduced-motion.
- Announcing each skeleton block to screen readers instead of putting one aria-busy on the region.
- Replacing the whole subtree on load, which resets scroll position and moves the screen reader’s cursor.
- Keep the skeleton in the same file as the component it mirrors and export both. Skeletons in a separate file drift out of sync within a month.
- Cache the last known item count and render that many skeletons. It is the difference between a stable container and one that resizes twice per load.
- For infinite scroll, render two or three skeleton rows at the bottom rather than a spinner. It doubles as an affordance that more is coming.
- A skeleton for a chart should be the chart’s bounding box with faint axis lines, not a solid block. The silhouette is the information.
- Fifty shimmering skeletons is fifty simultaneous background-position animations. Above about twenty, animate a single overlay across the group or disable the shimmer.
- Skeletons must not trigger the same data fetch as the real component. Keep them purely presentational with no hooks.
- Reserve space with aspect-ratio rather than a fixed height where the content is responsive, so the reservation stays correct at every width.
- content-visibility: auto on offscreen skeleton rows skips their layout and their animation entirely.
