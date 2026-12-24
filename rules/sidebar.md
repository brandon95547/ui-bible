# Sidebar

Persistent navigation beside the content: a product’s top-level destinations, always visible and always in the same place. It is a large-screen layout — where the column will not fit, the same destinations move into a Drawer or another mobile pattern.

Also called: Side Nav.

## Sizes

| Size | Height | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Expanded | 32px rows | 15px label | 268px | — | — | The default. Icon, label and count with no truncation. |
| Compact | 28px rows | 14px label | 240px | — | — | Twelve or more destinations, or a dense internal tool. 14px is as low as a destination label goes. |
| Rail | 44px targets | — | 56–80px | — | — | Icons only, each with a name and a tooltip. Only for icons the audience already knows. |
| Range | — | — | 208px | 400px | — | The band worth designing within. Below it labels clip; above it the column competes with the content. |
| Touch | 44px rows | — | — | — | 44px | Coarse pointers, wherever the sidebar survives as a column — usually a tablet. |

## Parts

- **Width** (268px default): A system default, not a universal number: it holds a two-word label, an icon and a count without truncating. 208–400px is the range worth designing within — narrower and labels clip, wider and the column starts competing with the content.
- **Row height** (32px · 28px compact): Denser than a button, because a list of destinations is scanned vertically rather than acted on one at a time. Rows grow to 44px on coarse pointers.
- **Label** (--text-ui · 15px / 21px): The same size every navigation surface uses, and it does not shrink to fit more rows in. Compact steps to 14px; nothing in the sidebar goes below that. See Typography.
- **Current destination** (Tint + 2px marker): The requirement is aria-current plus a cue that survives grayscale. This system spends a background tint and a 2px marker, absolutely positioned so the row’s box never changes; a left border or a heavier weight would meet the same requirement.
- **Group heading** (12px / 500, uppercase): Visually secondary to the destinations under it, but still readable text: 13px is the floor of the scale, and the muted foreground it uses clears 4.5:1.
- **Indentation** (14px per level): Enough to read as nesting without eating the label. Every level costs width, which is the practical limit on how deep navigation can usefully go.
- **Pinned footer** (Outside the scroll): Account and settings stay reachable however long the list gets. They are what people look for when everything else has failed.

## Do

- **Render destinations as links.** A link can be middle-clicked, opened in a new tab, copied and prefetched; a button can do none of those, and people do all of them in navigation. Reserve buttons for controls that act rather than navigate.
- **Mark the current destination in more than color.** aria-current="page" is what tells assistive technology where the user is, and a cue that survives grayscale is what tells everyone else. A tint plus a marker, a border, or a heavier weight all qualify.
- **Keep the footer out of the scroll region.** Long navigation scrolls. Account and settings are what people reach for when they are lost, so they should not be at the bottom of a list that has scrolled away.
- **Prefer a shallow structure, and know when it is really a tree.** Groups plus destinations is what most products need, and it is what people learn by position. Some professional tools genuinely navigate a hierarchy — an org chart, a file system, a category tree — and once nesting is unbounded, Tree View is the component built for it: roving focus, arbitrary depth, virtualization.
- **Fold to a labeled rail before you hide it.** From 640 to 1023px the sidebar becomes a rail, about 80px wide, with a short label under each icon. The same destinations in the same order.

## Don’t

- **Do not signal the current destination with color alone.** It fails for anyone with a color-vision deficiency, in grayscale, and in bright sunlight — and on its own it gives assistive technology nothing at all. Add aria-current, and a second visual cue.
- **Do not ship a rail without names.** A column of unlabeled icons turns recognition into guesswork and hovering. Every rail button needs an accessible name and a tooltip; if the icons are not already familiar to the audience, stay expanded.
- **Do not reorder destinations between visits.** Within a week people navigate by position rather than by reading. A list that sorts itself by recency or usage takes that away, and every trip becomes a search.
- **Do not shrink the labels to fit more rows.** Density is bought with row height and grouping, not with type size. Navigation labels are read from the corner of the eye by someone deciding where to go, which is the worst possible place to save a pixel.

## Accessibility

- Inactive labels use --ds-fg-secondary. Muted is reserved for icons, group headings and metadata, and even there it must clear 4.5:1 — a group heading is readable text, not decoration.
- The current-destination marker must reach 3:1 against the sidebar background: it is a non-text indicator carrying meaning.
- The edge between the sidebar and the content needs enough contrast to read as a boundary in both themes, or the two planes merge.
- Key Tab: Enters the navigation and moves through the destinations. Every row is reachable — nothing in the sidebar is pointer-only.
- Key Enter: Follows the focused destination. Space also activates a group header, which is a button rather than a link.
- Key ↑ / ↓: Optional: with roving focus, moves between destinations while the nav holds one tab stop. Useful once the list is long; not required.
- Key ← / →: Collapses and expands a group when focus is on its header, matching the disclosure pattern.
- Key Arrows on the handle: Where resizing exists, the handle takes focus and resizes in steps. Home returns to the default.
- Key Tab into a rail: A collapsed rail opens over the content while focus is in it, as it does under the pointer, and folds when focus leaves. Its toggle is reachable once it is open.
- Key Skip link: The first tab stop on the page jumps past the navigation. Without it, every keyboard user crosses the whole list to reach the content.
- `<nav aria-label="Main">` on The navigation region: A named landmark. A page with more than one nav needs a distinct label on each.
- `aria-current="page"` on The current destination: The value is "page". This is what tells assistive technology where the user is; styling alone does not.
- `aria-expanded + aria-controls` on Group headings: On the header button, pointing at the container it shows and hides.
- `aria-label` on Rail buttons: Required in the collapsed density — the visible label is gone, so the accessible name is all that is left.
- `title` on Truncated labels: So the full destination name is available on hover. Not a substitute for an accessible name.
- `role="separator"` on The resize handle, if present: With aria-orientation="vertical", aria-valuenow, aria-valuemin and aria-valuemax, so its position is announced as it moves.
- Focus: The focus ring is never removed, only restyled — 2px, inset, so it is not clipped by the sidebar’s own edge. Scroll the current destination into view on navigation, or someone deep in a long list loses their place on every trip.
- Mark groups up as lists so their size is announced: "Build, list of 3 items".
- The skip link must clear the sidebar as well as the app bar. Twenty destinations is a real barrier between a keyboard user and the page.
- In the rail density nothing is visible but glyphs, so the accessible name carries the whole meaning. Check it reads as a destination — "Deployments", not "rocket".
- Touch: Rows grow to 44px on coarse pointers, which clears the 24×24 that WCAG 2.5.8 asks for at AA with room to spare, and the resize handle is hidden entirely — a drag target that thin cannot be used with a finger. Below the layout breakpoint the column usually gives way to a Drawer, where the same rules apply.

## Notes

- Buttons instead of links, which breaks middle-click, open-in-new-tab and copy-link.
- A border for the current state instead of a positioned marker, so every label shifts by a pixel when the current item changes.
- No aria-current, leaving the current destination visible to sighted users only.
- Forgetting to scroll the current destination into view, so a long list loses the user’s place on every navigation.
- A rail whose icons are not familiar, which converts a navigation column into a row of quizzes.
- Order destinations by how often they are used, and then leave the order alone — position is what people learn first.
- Show a count when the number is actionable. "Deployments 3" where 3 means "needs review" is useful; a running total is decoration.
- A large product may benefit from search or a command palette alongside the sidebar. That is a convenience for power users, not evidence that the navigation is broken.
- Persist width and collapsed groups per user. State that resets on every visit makes the controls that set it pointless.
- The sidebar renders on every route. Keep route-specific state out of it and memoize it, or each navigation re-renders the whole list.
- Drive a resize with a pointermove listener writing a CSS variable rather than React state — a state update per mousemove drops frames on a long list.
- Prefetch on hover. Sidebar links are the most predictable navigation in a product, which makes them the cheapest to guess right.
- For very long navigation, content-visibility: auto on collapsed groups skips laying out what is not shown.
