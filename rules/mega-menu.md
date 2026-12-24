# Mega Menu

A wide, multi-column panel that exposes a whole section of a deep site at once. The engineering is entirely in the timing.

Also called: Flyout, Navigation Menu, Mega Nav, Drop-down Nav.

## Sizes

| Size | Height | Padding | Radius | Gap | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Trigger | 36px | 0 12px | — | 4px | — | — | Label plus chevron. Sits inside a 56–64px bar. |
| Panel | — | 20px | --radius-xl | — | — | the content container | Full container width. Never wider than the bar it hangs from. |
| Column | — | — | — | 32px | 11rem | — | Two to four columns. Five is a wall. |
| Item | 32px | 6px 8px | — | — | — | — | Label only. |
| Item with description | 48px | 6px 8px | — | — | — | — | Two lines. Use sparingly. |
| Featured | — | 16px | — | — | 13rem | — | One promoted item, last in the row. |
| Panel height | max 70vh | — | — | — | — | — | Past this the panel needs a scrollbar, which is the point at which it has too much in it. |

## Parts

- **Trigger** (36px tall, 12px inline padding): A real button, not a hover target. It opens on click and on Enter, which is the only reason the component works on touch and on a keyboard.
- **Chevron** (13px, rotates 180°): Present only on triggers that actually have a panel. A chevron on a plain link teaches users the affordance means nothing.
- **Open delay** (120ms): Long enough that a pointer crossing the bar on its way elsewhere never triggers a panel; short enough that a deliberate hover feels immediate. Zero when a panel is already open.
- **Close delay** (240ms): The grace period that covers the diagonal from the trigger to the far column. Entering the panel cancels it outright.
- **Panel offset** (6px below the bar): Close enough to read as attached; far enough that the trigger’s focus ring is not clipped. The pointer crosses the gap faster than the close delay.
- **Column** (min 11rem, 32px gutter): The gutter is wider than the row gap inside a column, so the eye reads down each column rather than across the panel.
- **Column heading** (12px overline, muted): This is the component. Headings are what turn sixty links into three decisions; without them the panel really is the wall of choice Hick’s law warns about.
- **Item description** (12px, one line): Optional, and it should stay optional. Descriptions on every item double the panel height and stop it being scannable.
- **Featured slot** (inset surface, 16px): A different background so it reads as promotion rather than as another category. Last in the row, so it never delays the navigation it sits beside.
- **Panel elevation** (--shadow-e4): Above the page, below a dialog. The panel is transient navigation, not a surface the user is meant to settle into.

## Do

- **Label every column.** The headings are what make a large panel scannable. Three headings turn sixty links into three decisions and then a dozen; without them it is genuinely a wall.
- **Open on click as well as hover.** Touch has no hover and a keyboard has no pointer. Hover is the accelerator for people with a mouse; the button underneath is the actual mechanism.
- **Keep the grace period asymmetric.** Opening is a commitment and should cost a moment; closing is recoverable and should be forgiving. Equal delays make one of the two feel wrong.
- **Switch panels instantly once one is open.** The user has already proven intent by opening the first panel. Charging the open delay again for every sibling makes the whole bar feel sticky.
- **Give the chevron to items that have a panel.** It is the only signal that a trigger holds more. Putting it on every item, including the ones that are just a link, makes it meaningless.

## Don’t

- **Do not open on contact.** A pointer traveling to the search box crosses the bar and detonates a panel over the page. It also makes the bar unusable for anyone who moves the mouse while reading.
- **Do not close the moment the pointer leaves.** The straight line from the trigger to the far column leaves the trigger almost immediately. Closing there punishes the most natural gesture a user can make.
- **Do not nest a menu inside the panel.** A flyout off a mega menu compounds the diagonal problem in two directions at once and gives the keyboard a level it cannot reason about. If the section needs a third level, it needs a page.
- **Do not put a form in it.** A panel that vanishes on a 240ms timer is not a place to type. Search, sign-in and newsletter fields belong in the bar itself or on a page.
- **Do not exceed about five columns.** Past five the panel spans the full width of a desktop monitor and the eye has nowhere to start. That is the point where the grouping stops rescuing it.

## Accessibility

- Column headings are 13px muted text and still need 4.5:1. They are the most important text in the panel — being small is not an exemption.
- The panel must reach 3:1 against the page behind it. Its own border does that job in dark themes, where the shadow does almost nothing.
- The open trigger must be distinguishable from its siblings by more than the chevron rotation, which is invisible to anyone not watching for it.
- Key Tab: Moves through the triggers, then into the open panel’s links.
- Key Enter / Space: Opens or closes the panel for the focused trigger.
- Key ↓: Opens the panel and moves into it.
- Key ← →: Moves between triggers along the bar.
- Key Escape: Closes the panel and returns focus to its trigger.
- Key Tab past the last link: Closes the panel. Leaving it open behind the next focused element is disorienting.
- `aria-expanded` on Each trigger: The state of the panel it controls. Without it a screen-reader user has no idea anything opened.
- `aria-haspopup` on Triggers with a panel: Only on the ones that have one. On a plain link it announces something that is not there.
- `<nav aria-label="Main">` on The bar: A named landmark, so it can be skipped and distinguished from a footer nav.
- `<ul> / <li>` on Each column: Real lists, so the screen reader announces "list, 3 items" and the user can decide whether to hear them.
- `Column heading` on Each column: A real heading element, or the grouping exists only visually and the panel becomes one undifferentiated list of sixty links.
- Focus: Focus never moves on hover — only on click, Enter or ↓. A panel that steals focus because a pointer drifted across the bar is far worse than one that opens a moment late. Escape returns focus to the trigger, and Tabbing out of the last link closes the panel.
- Announced as "Products, button, collapsed", then on open the panel’s headings and lists in order.
- The column headings must be real headings. To a screen reader the visual grouping does not exist, and without them the panel is sixty links in a row.
- Do not render the panel’s contents when it is closed. Sixty hidden links are still in the tab order and the accessibility tree unless they are properly removed.
- Keep the panel immediately after its trigger in the DOM, so the reading order matches the visual one.
- Touch: On touch the first tap opens the panel and the second follows the link — which means the trigger itself must not navigate on the first tap. Below the tablet breakpoint, replace the whole thing with a drawer and accordions; a hover-driven panel has no touch equivalent worth building.

## Notes

- Opening on contact, so panels flash at anyone whose pointer crosses the bar.
- Closing on pointer-out, so the diagonal path to the far column kills the panel halfway.
- Columns without headings, which is the version of a mega menu that Hick’s law really does describe.
- A chevron on every item, including the ones that are only a link.
- Sixty links left in the DOM and the tab order while the panel is closed.
- Trying to make the same component work on touch instead of swapping it for a drawer.
- Order the columns by traffic, not by the org chart. The leftmost column is read first, and it should be the one most people came for.
- Cap it at about seven items per column. Longer than that and the panel starts to scroll, which is the signal the section wants its own landing page.
- Preload the destination on hover-intent. The 120ms delay is already a commitment signal, and it buys the fetch a head start for free.
- Close the panel on route change. A panel still hanging open over the page the user just navigated to is a bug people report as "the menu is stuck".
- If two sections have almost the same columns, that is a merge waiting to happen — the duplication is in the information architecture, not the menu.
- Render the panel only when open. Four panels of sixty links each is 240 anchors mounted on every page of the site.
- Animate opacity, not height. Height animation lays out the whole panel every frame, and on a menu that is the first thing a visitor touches.
- Do not fetch the menu contents. Navigation is not dynamic data; ship it in the document so it works before hydration.
- Set a fixed panel height per group if the contents are known, so opening does not reflow the page underneath.
