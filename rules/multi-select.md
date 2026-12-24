# Multi-select

Pick several. Selections become removable tokens inside the field, so the chosen set stays readable without reopening anything.

Also called: Tag Picker, Token Input, Tags Input, Chips Input.

## Sizes

| Size | Height | Padding | Radius | Gap | Type | Min width | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px min | 4px | — | 4px | 14px | — | Table filters and dense forms. |
| Medium | 36px min | 6px | — | 6px | 15px | 14rem | The default. |
| Large | 44px min | 8px | — | 6px | 16px | — | Touch layouts and recipient fields. |
| Token | 24px | 0 4px 0 8px | full | — | 13px | — | Smaller than a standalone Chip so several fit inside the field. |
| Field ceiling | 3 lines of tokens | — | — | — | — | — | Past this, overflow into a counter. Four lines pushes the rest of the form down the page. |

## Parts

- **Field height** (36px min, grows to 3 lines): Matches a text field when empty so a form row stays aligned. It may grow, but a hard ceiling stops the layout jumping on every selection.
- **Token** (24px, pill, removable): A small Chip. Smaller than the free-standing chip so several fit on one line inside a 36px field.
- **Token gap** (6px): Tight enough that the set reads as one value, wide enough that two adjacent remove buttons are not mis-tapped.
- **Overflow counter** (“+9 more”, not a token): Deliberately not removable and not a chip, so it never reads as a selection that can be deleted.
- **Checkmark gutter** (14px, always reserved): Reserved on every row, selected or not, so labels stay on one left edge and rows do not shift as they are toggled.
- **Panel behavior** (Stays open on select): The defining difference from a Select. Closing after each pick makes four selections cost four openings.
- **Count** (Live region under the field): "4 of 5 selected". The only feedback a non-visual user gets that a toggle landed.

## Do

- **Support Backspace on an empty field.** Every user has learned it from email "To" fields. It costs three lines, and its absence makes the field feel wrong in a way people cannot name.
- **Keep the panel open while picking.** Selecting four permissions should be four clicks, not four clicks plus four reopenings — and the panel moving between clicks causes mis-selections.
- **Split a pasted list into tokens.** People paste ten addresses far more often than they type them. Rejecting a pasted list is the fastest way to make a recipient field feel hostile.
- **Give every remove button its own name.** "Remove" repeated nine times is useless to a screen-reader user. "Remove Read deployments" says exactly what disappears.

## Don’t

- **Do not hide the selection behind a count.** "3 selected" makes the user reopen the panel every time they want to check what they chose. The tokens are the reason to use this control at all.
- **Do not let the field wrap to four lines.** Every selection then pushes the rest of the form down the page, and the submit button moves while the user is aiming at it.
- **Do not use it for five options.** Checkboxes show every option and its state at once. A control that hides five options behind a click is strictly worse than showing them.
- **Do not make the whole token the remove target.** The user cannot then click a token to edit or re-open it, and a stray click deletes a selection instead of doing nothing.

## Accessibility

- Token labels owe 4.5:1 against the token fill — they are the value of the field.
- The remove × must reach 3:1 against the token fill. At 11px inside a tint this is the easiest thing on the page to under-contrast.
- The checkmark on a selected row must not be the only signal. Pair it with a text change or the row reads identically in grayscale.
- The overflow counter is content and owes 4.5:1 — it tells the user something is hidden.
- Key ↓: Opens the panel and moves the highlight to the first option. Focus stays in the field.
- Key Space / Enter: Toggles the highlighted option. The panel does not close.
- Key Backspace: On an empty query, removes the last token. The behavior everyone expects from an email field.
- Key ← / →: Optional roving focus across the tokens, so Tab does not stop nine times.
- Key Delete: On a focused token, removes it and moves focus to the next one.
- Key Esc: Closes the panel without changing the selection.
- Key Tab: Leaves the field entirely. Tokens must not each be a tab stop.
- `role="combobox"` on The input: With aria-multiselectable on the listbox and aria-expanded on the input.
- `aria-activedescendant` on The input: Tracks the highlighted option without moving DOM focus, exactly as in a single Combobox.
- `aria-selected` on Each option: Not aria-checked. In a multi-selectable listbox, selected is the correct state.
- `aria-label` on Each remove button: Must include the value: "Remove Read deployments". Nine buttons called "Remove" is nine identical controls.
- `aria-live="polite"` on The selection count: "4 of 5 selected". Without it, toggling an option produces no feedback at all.
- `aria-describedby` on The field: Points at the instruction — "Enter or comma to add" — which otherwise exists only visually.
- Focus: Removing a token must move focus to the next token, or to the input if it was the last — never to the body. Tokens are not individual tab stops; use roving focus across them so Tab crosses the field in one press.
- Announce the count on every change: "Read deployments removed, 3 of 5 selected".
- The field announces its whole value on focus, so a user landing on it hears what is already chosen rather than an empty combobox.
- In a token input, announce the instruction via aria-describedby — the Enter-or-comma behavior is invisible otherwise.
- Touch: Remove buttons need a 24px minimum inside the token and the field needs 44px overall. On a phone the panel should become a full-screen sheet: a floating panel plus an on-screen keyboard plus a wrapping token field leaves almost no room for the options themselves.

## Notes

- No Backspace-to-remove, which makes the field feel broken to anyone who has used an email client.
- Closing the panel after each selection, so four picks cost four openings.
- Hiding the selection behind "3 selected", removing the only reason to use this control.
- An uncapped field that wraps to four lines and shifts the rest of the form.
- Every remove button named "Remove", leaving assistive tech with nine identical controls.
- Losing focus to <body> after a token is removed.
- aria-checked instead of aria-selected on listbox options.
- Rejecting a pasted comma-separated list, which is how most recipient fields are actually filled.
- Keep the selection in the order the user chose, not sorted. Re-sorting on every pick makes the tokens jump and destroys the sense that the field is theirs.
- Show selected options at the top of the panel when the list is long, so removing does not mean hunting through forty rows.
- Offer "Select all" and "Clear" past about ten options. Selecting nine of ten is otherwise nine clicks.
- For a creatable field, validate as tokens commit and mark bad ones in red rather than refusing them. People fix a visible mistake and get stuck on a field that will not accept input.
- Expand the field on focus to show every token, and collapse back to the capped view on blur. It resolves the overflow tension without a permanent tall field.
- Keep the selection in a Set for membership checks. An includes() per option per render is quadratic and it shows at a few hundred options.
- Virtualize the panel past roughly 200 rows, adding aria-setsize and aria-posinset when you do.
- Do not animate token layout on add or remove. The field reflows, and animating that reflow is both expensive and disorienting.
- Debounce any request the selection triggers by about 300ms — picking four options should be one request, not four.
