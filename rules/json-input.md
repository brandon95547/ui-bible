# JSON Input

Structured-data entry with a gutter, live validation, and an error message that says which line broke.

Also called: Code Editor, YAML Editor, Config Field.

## Sizes

| Size | Height | Padding | Type | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Compact | 6 rows | 8px | 13px | — | — | A small payload inside a dialog or a table row expansion. |
| Default | 12 rows | 10px | 13px | — | — | The default. Deep enough to see a nested object whole. |
| Tall | 20 rows | 10px | 13px | — | — | A dedicated configuration page where the field is the screen. |
| Gutter | — | — | 11px | 2.5rem | — | Right-aligned, unselectable, widening only past 999 lines. |
| Measure | — | — | — | — | 48rem | About 90 monospace characters. Wider and deeply nested values become hard to trace back to their key. |

## Parts

- **Gutter** (11px, unselectable): The reason this is not a textarea. Without line numbers an error message has nothing to point at. Never part of a selection or a copy.
- **Error row** (Danger tone, semibold): The gutter number for the failing line changes weight and color. It is what turns "line 6" from a number into a location.
- **Type** (13px / 1.55 monospace): Same as a Code Snippet, for the same reason: 1, l and I must be distinguishable, and indentation only reads if the glyphs are even.
- **Tab width** (2 spaces): Two, not four. Config nests deeply and four spaces pushes the values off a narrow field.
- **Rows** (12 default, resizable): Deep enough to see a nested object without scrolling. Vertical resize stays enabled — this is the one field where users genuinely want more room.
- **Validation delay** (400ms after typing stops): Every partial object is invalid on the way to valid. Erroring instantly trains people to ignore the message.
- **Format action** (Below, right-aligned): Explicit, never automatic. Reformatting while typing moves the caret out from under the user.

## Do

- **Convert the parser offset into a line and column.** "Unexpected string at position 118" is a riddle. "Line 6, column 5: expected a comma" is an instruction, and it is a dozen lines of arithmetic.
- **Make Tab indent, and Escape-then-Tab escape.** A code field that does not indent is unusable. One that swallows Tab with no escape hatch is a keyboard trap and a WCAG 2.1.2 failure.
- **Separate syntax errors from schema errors.** Valid JSON can still be wrong. A user hunting for a missing brace when the real fault is an unknown key will never find it.
- **Offer Format as an explicit action.** People paste minified JSON constantly. One press to make it readable is the highest-value affordance on the component — and it must never fire on its own.

## Don’t

- **Do not show the raw parser message.** A byte offset is meaningless without counting characters by hand, and every engine words it differently. Translate it or say nothing.
- **Do not validate on every keystroke.** Every partial object is invalid on the way to being valid. An error that flashes at the first open brace teaches people to ignore the error line.
- **Do not reformat while the user types.** The caret jumps out from under them mid-word and their indentation is replaced by yours. Formatting is a request, not a policy.
- **Do not use it for a known, small shape.** Nobody should hand-write JSON for four settings. Every character of syntax is a chance to fail at a task a form would have made impossible to get wrong.

## Accessibility

- Every syntax color owes 4.5:1 against the inset surface, in both themes. Themes ported from an editor almost always fail on strings and comments.
- The gutter is non-content and may use the disabled tone — but the failing line’s number is content and owes full contrast.
- The error state is carried by border, message and gutter together, so it survives grayscale and High Contrast Mode.
- Do not distinguish syntax errors from schema errors by color alone; the wording carries it.
- Key Tab: Inserts two spaces. Shift+Tab outdents.
- Key Esc then Tab: Leaves the field. Required — without it, Tab-to-indent is a keyboard trap.
- Key ⌘ / Ctrl + Enter: Submits, since Enter must insert a newline.
- Key ⌘ / Ctrl + ⇧ + F: Formats. Optional, but it matches every editor the audience already uses.
- Key ⌘ / Ctrl + A: Selects the document only. The gutter must never be included.
- `aria-label` on The field: Names what the document is: "Deployment configuration JSON", not "Editor".
- `aria-invalid` on The field: Set when parsing fails. Not set for schema violations, which are valid documents with wrong values.
- `aria-errormessage` on The field: Points at the message element, which must be rendered before it is referenced.
- `role="status"` on The validation message: Polite, and debounced. Announcing on every keystroke is unusable.
- `aria-hidden` on The gutter: Line numbers are visual scaffolding. The error message carries the line for anyone not looking at them.
- `spellcheck="false"` on The field: Not ARIA, but the same intent: red squiggles under every key name make the real error impossible to find.
- Focus: The focus halo surrounds the whole control including the gutter, so it never looks like two adjacent fields. After a failed submit, focus moves into the field and the caret goes to the reported error position — putting the user exactly where the problem is.
- Announce the outcome, not the document: "Valid JSON" or "Line 6, column 5: expected a comma".
- Never announce the code as it is typed. A live region on a code field reading punctuation is the worst possible experience.
- For read-only payloads, state the size up front — "Response body, 24 lines" — so the user knows what they are about to arrow through.
- Touch: This is a desktop control. On a phone, an on-screen keyboard without braces, brackets and colons on the primary layer makes JSON editing genuinely hostile. Where you must ship it, provide a symbol bar above the keyboard with the six characters that matter, keep the field read-only where possible, and let the user copy the value out to edit elsewhere.

## Notes

- Showing the raw parser message with its byte offset.
- Validating on every keystroke, so an error flashes at the first open brace.
- Auto-formatting on type, which moves the caret and replaces the user’s indentation.
- Tab that leaves the field, making indentation impossible — or Tab with no escape hatch, which is a keyboard trap.
- A gutter that is selectable, so line numbers end up in the clipboard.
- Spellcheck left on, putting red squiggles under every key name.
- Line-height drift between gutter and body, desynchronizing the numbers from the lines.
- Using it for a small known shape that should have been a form.
- Keep the raw text as the source of truth. Parsing to an object and stringifying back destroys the user’s formatting and their comments-as-whitespace.
- Disable submit while the document is unparseable, and say why on the button’s tooltip. Submitting broken JSON to find out it is broken is a wasted round trip.
- Show the schema’s defaults as a placeholder or a "Reset to defaults" action. Most users want a small change to a known-good document, not a blank field.
- If you accept YAML too, detect which one was pasted and say so rather than erroring — the two are pasted interchangeably from documentation.
- Autosave drafts. A long config lost to a navigation is the most avoidable frustration this component has.
- Debounce parsing by about 400ms. Parsing a large document on every keystroke is measurable, and every intermediate state is invalid anyway.
- Do not tokenize for syntax coloring on every render. Memoize on the text, or a large payload re-highlights on each keypress.
- Cap the document size you will validate live. Past a few hundred kilobytes, move validation to submit and say so.
- Keep the gutter and body line-heights identical to the pixel. Any drift and the numbers desynchronize from the lines they label, which is worse than having no gutter.
