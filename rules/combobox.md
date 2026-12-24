# Combobox

Type to filter a list — and, when the field allows it, commit a value that was never in the list. The control that turns a hundred options into three keystrokes.

Also called: Autocomplete, Typeahead, Autosuggest, Searchable Select.

## Sizes

| Size | Height | Padding | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 30px 0 10px | 14px | — | — | — | Table filters and dense forms. |
| Medium | 36px | 0 34px 0 12px | 16px | 12rem | — | — | The default. |
| Large | 44px | 0 38px 0 14px | 17px | — | — | — | Touch layouts and single-field pages. |
| Panel | max 256px | — | — | — | Matches the input | — | About 8 rows. Fixed height so it never resizes as the query narrows. |
| Option | 30px | 0 8px | — | — | — | 44px on coarse pointers | 44px when a description is present, at every pointer type. |

## Parts

- **Input** (36px, identical to a text field): It is a real text input, which is why it can hold a caret and a partial query. That is the entire difference from a Select.
- **Chevron** (16px, trailing): Distinguishes it from a plain text field. Without it, users do not know a list exists until they type something.
- **Panel offset** (6px below): Close enough to read as attached, far enough that the input’s focus halo is not clipped.
- **Panel height** (max 256px, ~8 rows): Fixed, so the panel does not resize as the query narrows and move the row under the pointer.
- **Option row** (30px, 44px with a description): Dense, because the list is transient and scanned rather than acted on individually.
- **Match highlight** (Accent tint on the substring): Explains why a row is in the list. Without it a fuzzy match reads as a random result.
- **Active row** (Accent fill, no focus): Tracked by aria-activedescendant. DOM focus stays in the input for the entire interaction.

## Do

- **Keep focus in the input.** The user must be able to keep typing while the highlight moves. Move DOM focus into the list and the next keystroke goes to an option instead of the query.
- **Filter on a substring and show the match.** "york" should find "New York". Highlighting the matched characters explains why each row is there, which is what makes the result feel intentional.
- **Restore the last valid value on blur.** In a closed combobox, half-typed text that stays in the field looks like a selection. Restore the previous value, or clear it and say so.
- **Say when a request is in flight.** An empty panel during a fetch is indistinguishable from a query that matched nothing. The user retypes the thing that was already working.

## Don’t

- **Do not move focus into the list.** The user is mid-query. Once focus leaves the input, the next character they type goes nowhere useful and the interaction model breaks.
- **Do not use one for six options.** Typing is slower than scanning a visible list. A combobox over a short set adds a keyboard step to a decision that could have been made by eye.
- **Do not leave unmatched text in a closed field.** It looks like a selection and submits as nothing. The user finds out at validation, several fields later, with no idea which one is wrong.
- **Do not resize the panel as results narrow.** A panel that shrinks from eight rows to two moves everything under the pointer mid-click. Fix the height and scroll inside it.

## Accessibility

- The match highlight must reach 4.5:1 as text on its tint — it is the part of the row the user is reading.
- The active row must be distinguishable from idle rows without relying on color alone, since it is the only indication of what Enter will select.
- Option descriptions are content and owe 4.5:1, even though they read as secondary.
- The chevron owes 3:1 — it is the only signal that a list exists behind a field that otherwise looks like plain text input.
- Key ↓: Opens the panel and moves the highlight to the first option. Never moves DOM focus.
- Key ↑ / ↓: Moves the highlight, wrapping at both ends.
- Key Enter: Commits the highlighted option. With nothing highlighted, commits the typed text in an open combobox and does nothing in a closed one.
- Key Esc: Closes the panel on the first press and clears the query on the second.
- Key Tab: Commits the highlighted option and moves on. Tab must never leave a half-typed query behind.
- Key Home / End: Moves the caret within the query, not the highlight — this is a text field first.
- Key Alt + ↓: Opens the panel without moving the highlight, so the full list can be reviewed.
- `role="combobox"` on The input: With aria-expanded and aria-controls. This is the pattern; an input beside a div of results announces nothing.
- `aria-activedescendant` on The input: The id of the highlighted option. This is what moves the screen-reader cursor without moving DOM focus.
- `aria-autocomplete="list"` on The input: "both" only if you also inline-complete the text, which most fields should not.
- `role="listbox" / "option"` on The panel and rows: With aria-selected on the highlighted row. Group headers must sit outside the options.
- `aria-live="polite"` on A result count: "6 regions available". Without it a screen-reader user types and hears nothing.
- `aria-busy` on The panel: While a request is in flight, so silence reads as loading rather than as no results.
- Focus: DOM focus stays on the input from open to close. Committing an option keeps focus in the input with the value filled; Tab commits and moves on. Closing the panel must never send focus to the body.
- Announce the option count after typing settles, debounced by about 300ms: "6 regions available".
- Each option announces its position: "Europe (London), 3 of 6". Group headers must not be announced as options.
- A no-match state must be announced. Silence is indistinguishable from a request that never fired.
- Touch: The on-screen keyboard covers the lower half of the screen, so the panel must render above the field when there is not room below — or, better, become a full-screen sheet on small viewports. Option rows go to 44px. Set inputmode appropriately: a numeric combobox should not open a full keyboard.

## Notes

- Moving DOM focus into the list, so typing after the first arrow key goes nowhere.
- Leaving unmatched text in a closed field, which looks selected and submits as nothing.
- No loading state, so a slow fetch is indistinguishable from no results.
- A panel that resizes as results narrow, moving the row under the pointer.
- Prefix-only matching, which fails on "york" for "New York".
- Group headers marked up as options, so they are announced as selectable results.
- No result count in a live region, leaving screen-reader users with no feedback at all.
- Sort exact prefix matches above substring matches. Typing "us" should put "US East" above "Australia" even though both contain the letters.
- Show the full list on focus before anything is typed. It tells the user what kind of thing goes in the field, which a blank panel does not.
- Cache results per query string. Backspacing through a query should not re-request every intermediate state.
- For an open combobox, put "Create «query»" as the last row rather than the first — the user is looking for an existing value first.
- Preserve the caret when you programmatically set the input value. Naive implementations jump it to the end on every keystroke.
- Debounce async requests by about 300ms and cancel in-flight ones with an AbortController. Without cancellation a fast typist has six requests racing to render.
- Filter client-side under about 1,000 options. A round trip to filter a list already in memory is latency for nothing.
- Virtualize past roughly 200 visible rows, and add aria-setsize and aria-posinset when you do.
- Memoize the filtered list on the query and the option array. Re-filtering on every render is the usual cause of a laggy combobox.
