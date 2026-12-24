# List

Vertical rows of items — single-line, two-line, with leading and trailing content, or as key–value pairs.

Also called: Structured List, Description List, Definition List, Item List.

## Sizes

| Size | Height | Padding | Gap | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Compact | 32px | 4px 12px | — | 15px | — | — | — | Dense sets a user scans rather than reads — a file list, a log. |
| One line | 40px | 8px 14px | — | 15px | — | — | 44px on coarse pointers | The default for a scannable set. |
| Two lines | 52px | 10px 14px | — | — | — | — | — | When the metadata is what distinguishes items. |
| With avatar | 56px | — | 12px | — | — | — | — | A 32px avatar plus padding. Larger avatars belong in a Card. |
| Key column | — | — | — | — | 7rem | 12rem | — | Fixed, so every value starts on the same edge. |
| Measure | — | — | — | — | — | 40rem | — | A list stretched across a wide page leaves the trailing content marooned from the title. |

## Parts

- **Row height** (40px one line, 52px two): Both comfortably above the touch minimum. Two-line rows earn their extra height only when the metadata is what tells items apart.
- **Horizontal padding** (14px): Matches the container’s own padding, so a list inside a card does not look inset twice.
- **Leading gap** (12px): Fixed regardless of what is in the slot, so an icon row and an avatar row share a text edge.
- **Title** (15px, --ds-fg): The only full-contrast text in the row. Everything else is metadata and steps down.
- **Metadata** (12px, --ds-fg-muted): One step down in size, two in color. Equal weight makes the row read as two titles and the list stops being scannable.
- **Trailing** (Right-aligned, shrink-0): A badge, a count, a chevron or an action. It never shrinks — the title truncates instead.
- **Divider inset** (Aligned to the title): When there is a leading element, the rule starts at the text. Full-width rules make the list read as a table.

## Do

- **Use real list markup.** A screen reader announces "list, 12 items" from ul and li alone. No amount of styling on a stack of divs provides that.
- **Make the whole row the target when it navigates.** A link on the label alone leaves most of the row inert, and users click the row. The chevron is what says the whole thing is pressable.
- **Step the metadata down twice.** One step in size and two in color. Equal weight makes the row read as two titles, and the list stops being scannable.
- **Inset dividers to the text.** With a leading avatar or icon, a full-width rule makes the list read as a table. Starting the rule at the title separates rows without implying columns.

## Don’t

- **Do not build a table out of a list.** Once a second value aligns across rows, the reader is doing a table’s work with none of its sorting, alignment or headers.
- **Do not give a row three lines.** At three lines the row stops being scannable and each item wants its own container. That container is a Card.
- **Do not nest an action inside a pressable row without stopping propagation.** The user aims at the overflow menu, hits the row, and navigates away from what they were about to act on.
- **Do not let the title push the trailing content off.** The status is often the reason the user is scanning. The title truncates; the trailing content never shrinks.

## Accessibility

- Row titles owe 4.5:1. Metadata is content too and owes the same — "secondary" does not mean exempt.
- The selected row must be distinguishable from the hovered row, or nothing is legible while the pointer is in the list.
- Dividers owe 3:1 only if they are the sole separation. If rows have their own hover surface, the rules are decorative.
- A trailing chevron may use the disabled tone — it is an affordance, and the row is also pressable as a whole.
- Key Tab: Stops on each interactive row, then on any secondary action inside it.
- Key Enter: Activates the row. Space too, when the row is a button rather than a link.
- Key ↑ / ↓: Optional roving focus for a long list, so Tab does not stop fifty times. If you add it, the list is a listbox and needs those roles.
- Key Home / End: With roving focus, jumps to the first or last row.
- `<ul> / <ol> / <li>` on The list: The item count comes from the markup. A stack of divs announces nothing.
- `<dl> / <dt> / <dd>` on Key–value pairs: The term/definition relationship is what a description list is for, and it is announced.
- `role="listbox" / "option"` on A selectable list: Only when the list holds a selection. A navigable list stays as links or buttons.
- `aria-current="page"` on The row matching the current view: Distinct from selection — it means "you are here".
- `aria-label` on A secondary action: Must name the row: "More actions for api-gateway". Forty identical buttons otherwise.
- `list-style: none` on Styled lists: Safari removes list semantics when list-style is none. Add role="list" back explicitly.
- Focus: Focus order follows DOM order, which must follow visual order. When a row is removed, focus moves to the next row or to the list container — never to the body. A secondary action inside a pressable row must stop propagation on both click and keydown.
- The list announces its size: "list, 12 items". That is the single most useful thing the markup provides.
- Each row should read as one coherent phrase: "api-gateway, deployed 4 minutes ago, Live".
- An empty list needs an explicit message. A silent empty container is indistinguishable from one that failed to load.
- Touch: Rows go to 44px, which one-line rows already nearly meet. A secondary action inside a pressable row needs its own 44px target and enough separation that a thumb aiming at one does not hit the other — in practice that means moving the action to a swipe or an overflow menu on small screens.

## Notes

- Divs instead of ul and li, so the item count is never announced.
- list-style: none with no role="list", which silently removes semantics in Safari.
- Building a table out of a list, with columns the reader has to align by eye.
- Metadata at the same weight as the title, so the row has no primary label.
- A nested action that does not stop propagation, navigating away when the user aimed at the menu.
- The title pushing the status off the row.
- Three-line rows that should have been Cards.
- A silent empty state.
- Give an empty list an explicit message. A blank container is indistinguishable from one that failed to load, and users refresh.
- Truncate the title from the end but keep the trailing content pinned. The status is frequently the reason the user is scanning at all.
- Add a sticky header with a count for long lists. "48 deployments" answers a question the user would otherwise scroll to guess at.
- For selectable lists, put the checkbox in the leading slot and keep the row clickable for navigation. Two behaviors, two targets, no ambiguity.
- If every row has an overflow menu, consider whether the actions belong at the top of the list instead — one toolbar beats fifty menus.
- Virtualize past roughly 200 rows, and add aria-setsize and aria-posinset when you do — otherwise a windowed list reports "3 of 20" for 400 items.
- Give rows a fixed height where you can. Variable heights force a measurement pass per row and make virtualization far harder.
- Memoize the row component on its item id. A list re-rendering every row on every keystroke elsewhere is the usual cause of a sluggish page.
- Use content-visibility: auto on long non-virtualized lists to skip off-screen layout for free.
