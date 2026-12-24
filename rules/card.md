# Card

A container for content that belongs together and can be acted on as a unit. If neither is true, you want a section with a heading.

Also called: Tile, Panel, Media Card.

## Sizes

| Size | Padding | Radius | Icon | Gap | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Compact | 14px | 16px | — | 8px | 200px | — | Dense grids, sidebar cards, list items. |
| Default | 20px | 16px | — | 12px | 240px | 640px | The standard. Collections, forms, panels. |
| Comfortable | 24px | 16px | — | 16px | 320px | 760px | Marketing surfaces and single-card pages. |
| Stat tile | 16px | 16px | — | — | 160px | — | Dashboard metrics. Four across at 1024px. |
| Stat tile, leading | 16px | 16px | 44px chip / 20px glyph | 14px | 220px | — | Word-valued facts. Three across at 1024px — the value runs longer than a figure. |
| Grid track | — | — | — | 12px | 15rem | — | auto-fill minmax(15rem, 1fr) — reflows with no media queries. |

## Parts

- **Padding** (20px (md)): One step larger than any internal gap, so content reads as contained rather than clipped. 14px for sm, 24px for lg.
- **Radius** (16px · --radius-xl): The container radius. Anything rounded inside caps at about 8px, or the corners visually pinch.
- **Border** (1px --ds-border-subtle): The hairline does most of the edge definition, especially in light mode where the surface and the page are both white.
- **Header gap** (12px icon, 4px title/desc): Title and description are 4px apart because they are one unit; the gap to the body is 12px, three times larger.
- **Footer divider** (20px above, 16px below): Asymmetric on purpose. The eye reads a rule as belonging to the content beneath it, so it needs more air above.
- **Hover lift** (−1px, e0 → e3): One pixel and one elevation step. Any more and the card appears to jump, which makes it harder to click.

## Do

- **Make an interactive card a single target.** One <a> or <button> wrapping the whole card gives one focus stop, one hover state and one obvious action. Three nested links inside a clickable card is a keyboard trap and an ambiguous click.
- **Let the grid reflow itself.** auto-fill with minmax means the card count per row adapts to any container — including a resized panel, where media queries know nothing.
- **Keep the padding larger than the internal gaps.** If a card has 16px padding and 16px gaps, the content looks like it is trying to escape. One step of difference reads as deliberate containment.
- **Match the skeleton to the card.** A loading placeholder that is the same size and shape as the real card means no layout shift when data lands, and the user keeps their place.

## Don’t

- **Do not nest cards.** Two borders and two shadows one inside the other is visual noise with no added meaning. The inner grouping should be spacing, or at most a filled block with no border.
- **Do not put multiple links inside a clickable card.** Nested interactive elements inside a link are invalid HTML, produce unpredictable activation, and leave keyboard users unable to reach the inner controls reliably.
- **Do not use cards for comparable rows.** Six cards each with the same four fields is a table drawn badly. A table aligns the fields into columns, which is what makes them comparable.
- **Do not elevate every card in a grid.** Elevation is relative. Twelve floating cards read as visual noise and none of them stands out — which was the reason for the shadow in the first place.

## Accessibility

- The card border must reach 3:1 against the page if it is the only thing separating the card from the background.
- In dark mode the surface itself carries the separation, so the hairline can be softer. In light mode both surfaces are white and the hairline is doing all the work.
- A selected card uses a border plus a 1px ring so the state survives grayscale and high-contrast mode.
- Key Tab: Reaches an interactive card as one stop. A static card is not focusable.
- Key Enter: Activates a card rendered as a link.
- Key Space: Activates a card rendered as a button. Links do not respond to Space.
- Key ↑ ↓ ← →: Optional roving focus in a card grid, so Tab does not stop on all forty.
- `<a> or <button>` on The card root: A div with onClick is not focusable, does not respond to Enter, and announces as nothing.
- `aria-labelledby` on The card: Points at the card title, so the link announces as "api-gateway, link" rather than reading the whole card.
- `aria-selected / aria-pressed` on Selectable cards: aria-selected inside a listbox-like grid, aria-pressed for an independent toggle.
- `<article> or <li>` on The card element: A collection of cards is a list. Marking it up as one gives screen-reader users the count for free.
- `aria-busy` on A loading card: On the container, not on each skeleton line. Announcing twelve gray rectangles is noise.
- Focus: A 2px ring at 2px offset around the whole card. Because the card already has a border and a radius, the offset matters — a flush ring reads as a thicker border rather than as focus.
- A card collection should be a real list, so it announces as "list, 12 items". A pile of divs announces as nothing.
- The accessible name of an interactive card should be the title, not the entire contents. Without aria-labelledby, the whole card is read as the link text.
- Do not hide the primary action behind hover. A "View" button that only appears on hover is unreachable by keyboard and invisible on touch.
- Touch: A whole-card target is comfortably above 44px, which is one of the reasons cards work well on mobile. Keep any secondary action inside a card at least 44px and separated by 8px from the card edge.

## Notes

- A div with onClick as the card root — not focusable, no Enter, announces as nothing.
- Nested interactive elements inside a card that is itself a link. Invalid HTML and unpredictable behavior.
- Forgetting overflow-hidden on a card with an image, so the image squares off the rounded corners.
- Using a card to section a page, then wondering why the page looks busy. Sections want headings, not borders.
- Hover-only actions inside a card. Invisible on touch, unreachable by keyboard.
- Ask "could this be a link?" before adding a card. If the answer is no, a heading and whitespace will read better and weigh less.
- For a card with a full-bleed image, set padding="none" and pad the text block instead — and put overflow-hidden on the card so the image does not square off the corners.
- In a grid, give every card the same height with align-items: stretch and push the footer down with margin-top: auto. Ragged card bottoms make a grid look broken.
- A card that contains a form should not also be clickable. Pick one: container or target.
- content-visibility: auto on offscreen cards skips their layout and paint entirely. On a page with two hundred cards this is often the single biggest win.
- Virtualize past about a hundred cards. Cards are heavier than table rows because each one is a small layout of its own.
- Do not animate box-shadow on a grid of cards during scroll. Shadow is painted on the CPU; use a pre-composited layer or animate opacity between two stacked shadows.
- Lazy-load card images with loading="lazy" and an explicit width and height, or the grid reflows as each one arrives.
