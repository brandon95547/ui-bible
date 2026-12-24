# Tree View

Nested, expandable hierarchy with roving focus — for data that genuinely is a tree, which is far less data than the pattern gets used for.

Also called: File Tree, Hierarchy, Nested List, Explorer.

## Sizes

| Size | Height | Icon | Gap | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Compact | 24px | 12px | 6px | 14px | — | — | File explorers and inspectors, where vertical density is the point. |
| Default | 28px | 13px | 6px | 14px | — | — | The default. Category pickers and taxonomies. |
| Touch | 36px | — | — | — | — | Full-row target | The row is the target, so 36px is acceptable where a 36px button would not be. |
| Indent | — | — | 14px per level | — | — | — | Fixed. Four levels is the practical ceiling before the label loses its room. |
| Chevron hit area | — | — | — | — | 20px | — | Larger than the 12px glyph, so expanding does not require pixel accuracy. |

## Parts

- **Row height** (28px (24px compact)): Denser than a sidebar row, because a tree is scanned vertically at length. On touch it grows to 36px, which is below the 44px minimum only because the whole row is the target.
- **Indent per level** (14px): Enough to read as nesting, small enough that six levels still leave room for a filename. This single number is what caps the useful depth.
- **Chevron** (12px, rotates 90°): Present only on nodes with children. A chevron on a leaf teaches users the affordance is meaningless, and then they stop trusting it on real parents.
- **Indent guide** (1px at the parent’s chevron center): Aligned to the chevron, not the label, so the line traces the actual branch. Without it, tracing a deep child to its parent across a tall tree is guesswork.
- **Icon** (13px, muted): Type, not decoration: open folder, closed folder, file kind. It is the second signal that a node is expanded.
- **Selection** (Layer tint, full row): The whole row including the indent, so the selected item is unmissable in a tall tree. Distinct from the hover wash, which must never look like selection.
- **Roving tabindex** (One 0, rest −1): A 400-node tree is one tab stop. Anything else makes the tree a wall between the user and whatever follows it.

## Do

- **Give the whole tree one tab stop.** Roving tabindex is what makes a 400-node tree passable. Without it the tree is a wall a keyboard user has to tab through to reach anything after it.
- **Make → open, then descend.** Two presses of the same key to open a folder and enter it is the model every file explorer has taught. ← closes, then climbs to the parent.
- **Support typeahead.** Typing "b" jumping to Button.tsx is the difference between a usable tree and a theoretical one. It comes almost free with the roving focus you already built.
- **Persist the expanded set.** A tree that collapses on every navigation makes the user rebuild their context each time. Store the open node ids, not the whole tree.

## Don’t

- **Do not put a chevron on a leaf.** It promises children that do not exist. After two dead chevrons users stop trusting the affordance on real parents, and the whole tree becomes trial and error.
- **Do not use a tree for flat navigation.** Grouped sidebar links are not a hierarchy. Wrapping them in tree semantics promises arrow-key traversal and depth that the data does not have.
- **Do not nest past four levels.** The indent eats the label and users lose the thread. Deep data needs search over full paths, not a wider panel.
- **Do not make expanding and selecting the same event.** Opening a folder to see inside is not choosing it. If expanding also loads the folder into the detail panel, every exploration triggers work the user did not ask for.

## Accessibility

- Row labels owe 4.5:1 — they are the content of the component.
- Indent guides are decorative and may sit low, because depth is also carried by aria-level.
- The selected row must be distinguishable from the hover row. Reusing one token for both means a user cannot tell what is selected while the pointer is in the tree.
- Chevrons are affordances, not content, and may use the disabled tone — provided aria-expanded carries the same information.
- Key Tab: Enters the tree once, on the last-focused node, and leaves it once.
- Key ↓ / ↑: Moves to the next or previous visible node, regardless of depth.
- Key →: Opens a closed parent; on an open parent, moves to its first child.
- Key ←: Closes an open parent; on a leaf or closed node, moves to its parent.
- Key Home / End: Jumps to the first or last visible node.
- Key Enter: Activates a leaf, or toggles a parent.
- Key A–Z: Typeahead to the next node beginning with that character, wrapping.
- Key *: Optionally expands every sibling at the current level. Cheap to add and beloved by power users.
- `role="tree"` on The container: With aria-label. Promises the full arrow-key model above — do not use it without implementing that.
- `role="treeitem"` on Every node: Both parents and leaves. The distinction is aria-expanded, not the role.
- `aria-expanded` on Parents only: Its absence is what tells assistive tech a node is a leaf. Never set it to false on something with no children.
- `aria-level` on Every node: One-indexed depth. This is how depth reaches a screen-reader user, since indentation does not.
- `aria-selected` on Every node: With aria-multiselectable on the tree when more than one can be selected.
- `aria-setsize / aria-posinset` on Nodes in a virtualized tree: Required once rows are windowed, or "3 of 400" becomes "3 of 20".
- Focus: One roving tab stop. The tree remembers the last-focused node and returns there on re-entry. When a node is removed, focus moves to its nearest sibling and then to its parent — never to the body. Collapsing a parent that contains the focused node must move focus to that parent.
- A node announces as "ui, tree item, level 2, expanded, 3 of 4".
- Announce asynchronous loading. A branch that opens into silence for two seconds reads as an empty folder.
- An empty branch must say so explicitly — an expanded node with no announced children is indistinguishable from a broken one.
- Touch: Rows grow to 36px and the chevron gets a 44px hit area of its own, so expanding does not require hitting a 12px glyph. There is no hover, so selection and expansion must be visually distinct at rest. Deep trees on a phone are usually the wrong pattern — a drill-down list that replaces the view one level at a time is easier to use and easier to go back from.

## Notes

- Making every node a tab stop, so a 400-node tree is 400 tab presses.
- aria-expanded="false" on leaves, which makes screen readers announce empty folders that do not exist.
- Right arrow that only descends and never opens, so a closed branch cannot be entered from the keyboard.
- Reusing the hover token for selection, so nothing is distinguishable while the pointer is over the tree.
- Chevrons on leaves, which trains users to distrust the affordance everywhere.
- Collapsing the whole tree on navigation, forcing the user to rebuild their context each time.
- Expanding and selecting on one event, so browsing a folder fetches and navigates.
- Expand the path to the selected node on load, and nothing else. A tree that opens fully collapsed hides where the user already is.
- Add a filter box above the tree that matches on the full path and auto-expands the matches. In any tree past about fifty nodes this becomes the primary interaction.
- Distinguish "no children" from "children not loaded yet". A parent that expands into silence is indistinguishable from a broken request.
- Support Shift-click for a contiguous range when multi-select is on — it is what users expect from every file manager they have used.
- Give the chevron its own hit area of at least 20px. Expanding and selecting are different intents, and hitting a 12px glyph to separate them is unreasonable.
- Virtualize past roughly 200 visible rows, and add aria-setsize and aria-posinset when you do — without them a windowed tree reports "3 of 20" for a 400-node level.
- Keep expansion state in a Set of ids, not as a flag on each node. Toggling a flag deep in a nested object forces a rebuild of the whole tree on every click.
- Memoize the flattened list on the node data and the expanded set. Re-flattening on every render is the usual cause of a tree that feels sluggish to arrow through.
- Load branches lazily past a few hundred nodes, and prefetch on hover over a chevron — the fetch usually finishes before the click lands.
