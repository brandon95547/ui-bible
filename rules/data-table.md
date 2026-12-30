# Data Table

For comparing rows against each other. If the user is not comparing, a list of cards reads better and survives mobile.

Also called: Table, Data Grid, Grid.

## Sizes

| Size | Height | Padding | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Compact | 36px | 0 12px | 14px | — | — | pointer only | Power users on large screens. Offer it; never default to it. |
| Normal | 44px | 0 14px | 14px | — | — | 44px | The default. Holds two lines of metadata and clears the touch minimum. |
| Relaxed | 56px | 0 16px | 14px | — | — | 56px | Rows with avatars, thumbnails, or two-line cells. |
| Header | 36px | 0 14px | 14px / 500 | — | — | — | Always shorter than a data row. |
| Selection column | — | — | — | 40px | — | — | Fixed width. Never let it flex. |
| Numeric column | — | — | — | — | 10ch | — | Right-aligned, tabular. Wide enough for the largest plausible value. |

## Parts

- **Header height** (36px): Shorter than a row, on the raised surface (level 2): one step above the rows, closed by a stronger rule underneath. It is a label strip, not a row of data, and the height difference says so.
- **Row height** (36 / 44 / 56px): Compact, normal, relaxed. 44px is the default because it holds two lines of metadata and clears the touch minimum.
- **Cell padding** (14px horizontal): The same on both sides so a right-aligned number and a left-aligned label are optically equidistant from the column edge.
- **Ruling** (1px horizontal only): Row rules at 6–7% alpha, and a stronger 12–13% rule closing the header band. Vertical rules add roughly twenty lines per screen and turn a table into a spreadsheet.
- **Numeric alignment** (Right, tabular-nums): Units line up in a vertical strip, so magnitude is readable as shape. This is the highest-value formatting rule in any table.
- **Sort affordance** (Hidden until hover): A permanent ⇅ on every sortable column is twelve pieces of chrome nobody is looking at. It appears on hover and stays once sorted.

## Do

- **Right-align numbers with tabular figures.** Units land in the same column on every row, so orders of magnitude are visible as shape. Left-aligned numbers force the reader to count digits.
- **Keep the header visible while scrolling.** Past about fifteen rows the user has forgotten which column is which. A sticky header at e2 costs nothing and removes constant scrolling back to the top.
- **Replace the filter row with bulk actions in place.** Pushing the table down when a row is selected moves the row you just clicked out from under the cursor. Swap the toolbar contents instead.
- **Drop the least decision-relevant columns first.** Shed columns in a deliberate order. The identifier, the status and the actions survive to the smallest size, and a column may leave the row only if its value is still in the row’s detail or card.
- **Reserve the actions column first.** People open an admin table to act on a row. Size that column to its buttons, pin it to the right, and let the other columns share what is left.
- **Give every column a width rule.** Name or title grows. Status, date and number fit their content. Email and notes may shrink to a minimum. Without a rule, one long email squeezes everything.
- **Check it at 1024px with the sidebar open.** That leaves about 676px. Then check 1280, 1366 and 1440. No button in any row may end outside the table.
- **Put only whole-table controls above it.** Search, two or three filters, columns, export and New. Five at most, the rest in a menu. Apply filters at once when results are fast, with an Apply button when they are slow.

## Don’t

- **Do not add vertical rules.** A twelve-column table gains eleven vertical lines on every screen. Alignment already separates the columns; the rules only add noise.
- **Do not scroll a table sideways on a phone.** Columns off-screen are columns nobody reads. Turn each row into a card. The exception is a table whose point is comparing across columns, such as prices or specifications: scroll it inside its own box, pin the first column, and leave one column partly showing.
- **Do not zebra-stripe.** Striping was a fix for tables with no row rules. With a 1px rule and adequate row height it just adds a second competing pattern and makes hover harder to see.
- **Do not make the whole row clickable and also selectable.** Clicking a row navigates; clicking the checkbox selects. If the checkbox does not stop propagation, selecting a row navigates away from it.
- **Do not put two facts in one column.** They cannot be sorted. One kind of data per column, the unit in the heading, the same number of decimals all the way down.
- **Do not fill empty cells with a dash.** A screen reader says it as if it were data. Leave the cell blank, or write Not set when that matters.
- **Do not give a row two status signals.** One badge, for what needs attention. When every row shouts, the bad one cannot be found.

## Accessibility

- Header labels are muted but must still reach 4.5:1 on the raised header band — they are text, not decoration.
- Row hover and row selected must be distinguishable from each other and from the default row. Three states, three distinct values.
- Status badges inside cells follow the badge rules: color plus a word, never color alone.
- Key Tab: Moves through interactive elements in the table: sort buttons, checkboxes, row actions.
- Key Space: Toggles a focused row checkbox.
- Key Enter: Activates a sort header or a row link.
- Key Shift + click: Range-selects between the last selected row and this one.
- Key ⌘/Ctrl + A: Selects all rows when focus is inside the table.
- Key ↑ / ↓: Optional row-level focus in a grid-style table. Requires role="grid".
- `<table> + <th scope>` on Structure: Real table semantics. A grid of divs with role="table" is possible but almost always implemented incompletely.
- `aria-sort` on The sorted <th>: "ascending", "descending" or absent. Only one header carries it at a time.
- `<caption>` on The table: Names the table for screen-reader users. Visually hidden is fine.
- `aria-label` on Row checkboxes: "Select api-gateway", not "Select row". A column of identical names is useless.
- `aria-live="polite"` on The selection count: Announces "3 selected" without moving focus.
- `aria-busy` on <tbody> while loading: On the container, so the update is not announced row by row.
- `aria-rowcount` on A virtualized table: The total, not the rendered count — otherwise it announces "row 12 of 20" in a table of 5,000.
- Focus: With a sticky header, set scroll-padding-top on the scroll container so a focused row is never hidden underneath it. This is WCAG 2.4.11 and it is very easy to miss.
- Header cells must use <th scope="col">. Without scope, cells are announced with no column context and the table is unusable.
- Announce the result count after filtering or sorting: "Sorted by requests, descending. 248 rows."
- Do not put essential information in a column that is hidden at small widths — hidden means gone for assistive tech too.
- Touch: Rows are 44px at normal density. Keep the checkbox column at least 40px wide so the tap target does not overlap the first data column, and never put two adjacent icon buttons in a row without 8px between them.

## Notes

- Left-aligning numbers, so magnitudes cannot be compared at a glance.
- Forgetting scope on header cells, which leaves screen-reader users with no column context.
- Using the array index as the row key, so sorting scrambles React state and selection follows the wrong rows.
- A sticky header without scroll-padding, so tabbing to a row scrolls it underneath the header.
- Announcing every row as it loads instead of setting aria-busy on the tbody.
- Hiding columns by window width. The table sits beside a sidebar, so it has far less room than the window does.
- Moving focus to the top of the page after a row is deleted. It belongs on the next row.
- Sort by the column users care about most, descending, by default. An unsorted table makes every visit start with a click.
- Show the total row count near the pagination. "1–20 of 248" answers a question users ask on every table.
- One or two row actions sit in the row. Three or more go in one menu. Four buttons on each of twenty rows is eighty targets.
- Persist sort, filters and density in the URL. A table state that vanishes on refresh cannot be shared with a colleague.
- Virtualize past about 200 rows. Below that the DOM cost is negligible and virtualization adds real complexity — including breaking Ctrl+F.
- Memoize the column definitions. Recreating them each render invalidates every memoized row.
- Sort and filter on the server once the dataset passes a few thousand rows. Client-side sorting of 50,000 rows blocks the main thread for seconds.
- Store selection in a Set keyed by id. An array with .includes() is O(n) per row and turns selection into an O(n²) render.

## Sources

- [Primer: data table](https://primer.style/product/components/data-table/guidelines/)
- [Carbon: data table](https://carbondesignsystem.com/components/data-table/usage/)
- [Nielsen Norman: tables on phones](https://www.nngroup.com/articles/mobile-tables/)
