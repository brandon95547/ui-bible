# Transfer List

Two panes — available and selected — for assigning from a large fixed set where the result has to be reviewable as a list.

Also called: Dual Listbox, Pick List, List Builder.

## Sizes

| Size | Height | Padding | Gap | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Compact | 160px panes | — | — | — | 12rem each | — | Inside a dialog, or beside other fields in a settings page. |
| Default | 224px panes | — | — | — | 14rem each | — | The default. About eight visible rows per pane. |
| Tall | 320px panes | — | — | — | 16rem each | — | A dedicated assignment screen where this is the only control. |
| Row | 30px | 0 8px | — | 13px | — | Not a touch control | Dense. Both panes are scanned rather than acted on item by item. |
| Move column | — | — | 6px | — | 2.5rem | — | Four 32px buttons, vertically centered between the panes. |

## Parts

- **Pane width** (Equal, min 14rem each): Equal on purpose. An asymmetric pair implies one side matters more, and the whole point is that both do.
- **Pane height** (224px (160px compact)): About eight rows. Both panes share a height even when one is empty, so nothing shifts as items move.
- **Header** (Select-all + title + count): The count is the feedback. Without it a move of one item out of forty produces no visible change at all.
- **Filter** (Per pane, optional): Both panes get one. Filtering the assigned pane is how a user checks for a specific permission in a long list.
- **Move column** (4 buttons, vertically centered): Single chevron for the checked items, double for everything visible. Centered so the direction is unambiguous.
- **Row height** (30px, monospace where technical): Dense, because both panes are scanned as lists. Monospace for identifiers so prefixes line up and groups become visible.
- **Live count** (Below, aria-live): "9 of 40 assigned". The only feedback a non-visual user gets that a transfer happened.

## Do

- **Make double-click move an item.** The move buttons are for batches. Requiring a trip to a 32px button for every single item is why this pattern is remembered as tedious.
- **Give both panes a count and a filter.** The count is the only visible feedback that a move happened when the lists are long. The filter is how a user checks whether one specific item is assigned.
- **Clear the tick marks after a transfer.** The ticks mean "queued to move". Leaving them set after the move means the next click on a chevron moves things the user thought they were done with.
- **Keep both panes the same height, always.** A pane that shrinks when it empties moves the move buttons, which is exactly where the pointer is heading.

## Don’t

- **Do not use one for ten options.** Two panes, four buttons and two filters to choose from ten items is more interface than decision. Checkboxes show everything and move nothing.
- **Do not conflate ticking with moving.** A tick queues an item; the chevron moves it. Moving on tick removes the ability to batch, which is the only reason the pattern beats checkboxes.
- **Do not ship it on mobile.** Two panes plus a move column on a 390px screen leaves about 150px per list. It is a desktop control, and the mobile fallback is a checkbox list.
- **Do not make drag the only way to reorder.** Drag excludes keyboard users entirely and is unreliable on touch. Up and down controls are the accessible path; drag is the enhancement.

## Accessibility

- A checked row must differ from a hovered row by more than a tint — at a 30px row height a faint wash is invisible in daylight.
- Move buttons must reach 3:1 when enabled. Disabled ones may use the disabled tone, since their state is also carried by aria-disabled.
- Pane counts are content and owe 4.5:1 — they are the primary feedback that a transfer happened.
- The empty-pane message owes 4.5:1; it is the only thing distinguishing "nothing assigned" from a rendering failure.
- Key Tab: Moves between the panes and the move column as whole regions, not item by item.
- Key ↑ / ↓: Moves within a pane’s listbox.
- Key Space: Ticks or unticks the focused item.
- Key Enter: Transfers the focused item immediately — the keyboard equivalent of a double-click.
- Key Shift + ↑ / ↓: Extends the tick selection, as in any multi-selectable listbox.
- Key ⌘ / Ctrl + A: Ticks everything visible in the focused pane, respecting the filter.
- `role="listbox" aria-multiselectable` on Each pane: With aria-label naming the pane. Two anonymous lists side by side are indistinguishable.
- `role="option" aria-selected` on Each item: Selected means checked, not assigned. Which pane it is in carries the assignment.
- `aria-label` on Each move button: "Assign 3 selected", not "Move right". Direction is meaningless without knowing which pane is which.
- `aria-live="polite"` on The summary count: "9 of 40 assigned". The only feedback a screen-reader user gets that a transfer landed.
- `aria-disabled` on A move button with nothing to move: Kept in the tab order so the column never changes size or position.
- Focus: After a transfer, focus stays on the move button so a user can transfer again immediately. If the pane the items came from is now empty, move focus to the other pane rather than leaving it on a control that has become disabled.
- Announce the result of every transfer: "3 permissions assigned, 9 of 40 assigned".
- Each pane announces its size on entry: "Available, listbox, 31 items".
- When a filter is applied, announce the new count — otherwise a user arrowing through a filtered pane has no idea items are hidden.
- Touch: This is a desktop control and should be replaced below about 768px, not squeezed. Two panes and a move column on a phone leave roughly 150px per list, which is unusable. The fallback is a filtered checkbox list with a count — same data, same outcome, one column.

## Notes

- Moving items on tick, which removes the ability to batch.
- Leaving ticks set after a transfer, so the next chevron press moves the wrong things.
- Panes that resize as they empty, shifting the move buttons under the pointer.
- Move buttons labeled "Move right", which means nothing without knowing which pane is which.
- No live count, so a screen-reader user has no feedback that anything moved.
- A filter on the available pane only, making the assigned list impossible to search.
- Shipping it below 768px, where two panes cannot fit.
- Drag-only reordering, which excludes keyboard users entirely.
- Group items with headers in the available pane when the set has natural prefixes. "deployments.*" as a group makes forty permissions read as six decisions.
- Sort the assigned pane the same way as the available pane. Reordering by assignment time makes it impossible to check whether something specific is in the list.
- Show a diff summary on submit — "adding 3, removing 1" — for anything security-related. It converts a list into a decision the user can confirm.
- Persist the filter text while items move. Clearing it after every transfer makes "assign all the read permissions" needlessly painful.
- If most users end up with nearly everything assigned, invert the control: start with everything assigned and let them remove.
- Virtualize both panes past roughly 200 items, and add aria-setsize and aria-posinset when you do.
- Keep the assigned set in a Set for membership checks. An includes() per item per render is quadratic and shows at a few hundred options.
- Derive the available pane rather than storing it. Two arrays that must stay complementary will eventually disagree.
- Do not animate items between panes. The lists reflow and the animation lands on the wrong rows the moment a filter is active.
