# Textarea

Multi-line free text. Autosize, counters, a resize handle the user keeps — and an Enter key that must not submit the form.

Also called: Multiline Input, Comment Box, Text Area.

## Sizes

| Size | Height | Padding | Radius | Type | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 2 rows ≈ 56px | 8px 10px | 8px | 14px | — | Inline comment boxes and dense forms. |
| Medium | 4 rows ≈ 96px | 10px 12px | 8px | 16px | — | The default. Descriptions and notes. |
| Large | 6 rows ≈ 152px | 12px 14px | 12px | 17px | — | The main content field on a page dedicated to writing. |
| Autosize ceiling | 12 rows | — | — | — | — | Grows with content to here, then scrolls. Non-negotiable — without it the submit button leaves the screen. |
| Measure | — | — | — | — | 36rem | About 70 characters per line. Wider and the eye loses the start of the next line. |

## Parts

- **Initial rows** (4 rows ≈ 96px): The promise about the expected answer. Two rows for a sentence, four for a paragraph. Ten rows makes an honest short answer feel inadequate.
- **Padding** (10px 12px): Slightly more vertical padding than a single-line input, because the first line needs to sit off the top edge rather than be optically centered.
- **Line height** (1.6): Looser than a single-line control. Multi-line text needs the leading to stay readable, and it is what makes the row count predict the height.
- **Max height** (12 rows, then scroll): The ceiling on autosize. Without it, a pasted wall of text pushes the submit button below the fold and the user cannot find it.
- **Resize handle** (Vertical only, 16px): Never horizontal — a field wider than its container breaks the form layout. Disabled when autosize is on, since two things would be fighting for the height.
- **Counter** (12px, top-right of the field): Visible from the first character. Appearing only near the limit means the user learns about it after they have written past it.
- **Message** (Stacks under the description): It never replaces the description. Losing the instructions at the moment of failure is exactly backward.

## Do

- **Let Enter insert a newline.** It is what the key means in a multi-line field. If a submit shortcut is needed, use ⌘/Ctrl+Enter and print it next to the button.
- **Show the counter from the first character.** The limit is a constraint on what to write, not a punishment discovered afterward. At 290 of 280 the user is rewriting, not trimming.
- **Allow going over, then explain.** Hard-blocking at the limit swallows keystrokes mid-word. Let the text through, mark it as an error, and say how much to cut.
- **Cap the measure at about 70 characters.** A textarea stretched across a 1440px window produces lines the eye cannot track back from. Width is a readability setting, not a space-filling one.

## Don’t

- **Do not submit on bare Enter.** The user was writing a paragraph and the form went away. They have no idea what they pressed, and the draft is gone.
- **Do not allow horizontal resize.** A field dragged wider than its container breaks the form layout and can push the submit button off-screen. Vertical only, always.
- **Do not use the placeholder as the label.** It disappears at the first keystroke, which for a long answer means the question is gone for the entire time it takes to answer it.
- **Do not grow without a ceiling.** A pasted log file turns the field into the page and the submit button ends up below the fold with no indication it is there.

## Accessibility

- The idle border owes 3:1 — it is the only thing showing an input is there.
- Placeholder text owes 4.5:1 like any other text. The common 2.5:1 placeholder is a contrast failure people excuse because it is "just a hint".
- The error state changes the border, the message and the counter together, so it survives grayscale and High Contrast Mode.
- The resize handle is a control and owes 3:1 against the field fill.
- Key Enter: Inserts a newline. Always.
- Key ⌘ / Ctrl + Enter: Submits, when the surrounding surface has a submit action. Must be printed next to the button.
- Key Tab: Leaves the field. It must never insert a tab character — that traps keyboard users inside the textarea.
- Key Esc: In a comment box, optionally discards the draft. Confirm first if anything has been typed.
- Key ⌘ / Ctrl + A: Selects the field’s content only, never the page.
- `<label for>` on The field: A real label element. aria-label is the fallback for a field with no visible label, such as a bare comment box.
- `aria-describedby` on The field: Points at the description and, when present, the counter — so both are read after the label.
- `aria-invalid` on The field: Set when the value is invalid, including over the character limit.
- `aria-errormessage` on The field: Points at the message element, which must be rendered before it is referenced.
- `role="status"` on The counter: Polite, and throttled to roughly every 20 characters. Announcing every keystroke is unusable.
- `maxlength` on The field: Deliberately omitted when you want to allow going over. A hard maxlength swallows keystrokes with no explanation.
- Focus: The focus halo must be visible on all four sides, which means the field cannot sit flush against a container edge. On error, focus moves to the first invalid field and the message is announced — not just colored.
- Announce the limit in the description, not only in the counter: "Up to 280 characters" is read once, at the point it is useful.
- Throttle counter announcements. Every keystroke is unusable; roughly every 20 characters, plus one at the limit and one when going over, is right.
- A textarea with a placeholder and no label announces as "edit text, blank" once typing starts. There must always be a real label or an aria-label.
- Touch: The on-screen keyboard covers the lower half of the screen, so a textarea near the bottom of a form must scroll into view on focus along with its submit button. Autosize matters more on touch than anywhere else: a two-row field on a phone shows almost nothing of what has been written. Set inputmode and the enterKeyHint so the keyboard offers a newline key rather than "Go".

## Notes

- Submitting on bare Enter, silently destroying drafts.
- A counter that only appears near the limit, so the constraint is discovered after it is broken.
- A hard maxlength that swallows keystrokes mid-word with no explanation.
- Autosize with no ceiling, pushing the submit button off the screen.
- resize: both, letting the user break the form layout horizontally.
- Placeholder as label, which disappears exactly when the user needs the question most.
- A 12-row field for a one-sentence answer, which makes an honest short answer feel wrong.
- Autosave drafts on a debounce. A long answer lost to a refresh is the most avoidable frustration this component has.
- Preserve the draft when validation fails elsewhere in the form. Users notice immediately when a rejected submit clears the paragraph they wrote.
- Set enterKeyHint on mobile so the on-screen keyboard offers a newline key rather than "Go".
- If the field accepts Markdown, say so under it and offer a preview toggle. Users type asterisks either way; the question is whether the product acknowledges it.
- Trim trailing whitespace on submit, not while typing. Trimming as the user types eats the space they just pressed before the next word.
- Autosize needs two writes and one read per keystroke: reset the height, read scrollHeight, set the height. Reading before the reset returns the previous height forever.
- Prefer CSS field-sizing: content where it is supported and keep the JS as a fallback — it removes the layout thrash entirely.
- Debounce autosave and validation by roughly 300ms. Validating on every keystroke in a long field is wasted work and produces errors while the user is mid-word.
- Do not re-render an entire form on every keystroke in one textarea. Keep the value local and lift it on blur when the form is large.
