# Text Field

The control that asks a human to type something. Every decision here — label position, validation timing, helper text — is about reducing the chance they get it wrong.

Also called: Text Input, Input, Textbox, Email Field, URL Field.

## Sizes

| Size | Height | Padding | Radius | Icon | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 10px | 8px | 14px | 14px | 120px | — | 44px (padded) | Toolbars, table filters, inline editing. |
| Medium | 36px | 0 12px | 8px | 15px | 16px | 160px | 40ch | 44px (padded) | The default for every form. |
| Large | 44px | 0 14px | 12px | 17px | 17px | 200px | 40ch | 44px (native) | Mobile forms, authentication, checkout. |
| Textarea | 88px min | 10px 12px | 8px | — | 16px | — | 68ch | — | Roughly four lines by default. Auto-grows to twelve, then scrolls. |

## Parts

- **Label** (15px / 500, 6px above): Above the field for the shortest eye path and the most robust behavior under translation. Muted weight so it never competes with the value the user typed.
- **Required marker** (Asterisk + sr-only text): The asterisk is aria-hidden and paired with a visually hidden "(required)". A red star alone is meaningless to a screen reader and to anyone who has not learned the convention.
- **Control height** (36px (md)): Identical to a button and a select, so a row of mixed controls shares a baseline with no per-component nudging.
- **Horizontal padding** (12px): Gives the caret room at the left edge. Below 10px the first character looks like it is touching the border.
- **Focus treatment** (Border + 3px halo): The halo is what makes focus visible at a glance; the border change is what makes it precise. A 1px border change alone is not enough for low-vision users.
- **Help text** (13px, muted, always present): Static guidance that never disappears. Validation messages stack below it rather than replacing it — losing the instructions at the moment of failure is exactly backward.

## Do

- **Size the field to the expected answer.** A three-character CVC field 400px wide tells the user they have got the format wrong. Field width is a legitimate and free affordance.
- **Use the right type and inputmode.** On mobile this changes the keyboard. type="email" gets an @ key; inputMode="decimal" gets a numeric pad. It is a one-attribute usability win that almost nobody bothers with.
- **Keep help text visible at all times.** Instructions are needed most at the moment of failure. Replacing the help text with the error removes the guidance exactly when the user needs it.
- **Mark whichever set is smaller.** If most fields are required, mark the optional ones. Marking every field with an asterisk is the same as marking none — it stops being information.

## Don’t

- **Do not use a placeholder as a label.** It disappears when the user types, it usually fails contrast, screen-reader support for it is inconsistent, and anyone who gets interrupted mid-form loses the question entirely.
- **Do not validate on every keystroke.** An email address is invalid for every character except the last. Telling the user they are wrong while they are still typing trains them to ignore your error messages.
- **Do not block characters silently.** A field that refuses keystrokes with no explanation looks broken. Accept the input, then explain why it is not valid — and strip formatting yourself rather than demanding the user does.
- **Do not stretch every field to the container.** A row of identical full-width fields gives no clue what any of them expects. It also produces a 900px-wide postal code field on a desktop layout.

## Accessibility

- The typed value must reach 4.5:1. Placeholder text also counts as text — ours is --ds-fg-muted at 4.6:1, which is the floor, not a target.
- The field border is the boundary of a control and must reach 3:1 against the surrounding surface, per WCAG 1.4.11.
- Error state is never color alone: the border changes, an icon appears, and the message is text.
- Key Tab: Moves between fields in DOM order.
- Key Enter: Submits the form when the field is inside one — expected behavior on single-field forms.
- Key ↑ / ↓: Steps a number input by its step value.
- Key Esc: Clears a search input that has a clear affordance.
- Key ⌘/Ctrl + A: Selects the field contents, not the page.
- `<label for>` on Every field: A real label element. Clicking it focuses the input, which also enlarges the effective target considerably.
- `aria-describedby` on input: Points at the help text and the error message. Multiple ids are allowed and are announced in order.
- `aria-invalid` on input: Set on error, removed when it clears. Screen readers announce "invalid entry" on focus.
- `role="alert"` on The error message: Announces the message without moving focus. Do not use aria-live="assertive" on the field itself.
- `autocomplete` on input: Required by WCAG 1.3.5 for personal data. It is also the single biggest completion-rate win in any form.
- `inputmode` on input: Chooses the mobile keyboard. Independent of type, which controls validation and autofill.
- Focus: A 2px accent border plus a 3px halo. The halo is deliberately larger than the standard focus ring because the field already has a border — a 2px ring at 2px offset would read as a double border rather than as focus.
- Never rely on placeholder text for the accessible name. Support is inconsistent and it disappears on input.
- Announce the character counter with aria-live only when the user is close to the limit — announcing every keystroke floods the queue.
- On submit failure, move focus to the first invalid field and announce a summary of how many errors there are.
- Touch: 44px targets on coarse pointers. Set autocapitalize and autocorrect appropriately — an email field that capitalizes the first letter is a real source of failed logins.

## Notes

- Omitting autocomplete. It fails WCAG 1.3.5 and it measurably reduces form completion.
- Using type="number" for phone numbers, card numbers and postal codes. It strips leading zeros, allows exponent notation, and shows spinners nobody wants.
- Putting the error message above the field. Screen readers announce it before the label, and sighted users read it before they know which field it belongs to.
- Disabling paste on password or confirmation fields. It breaks password managers and makes people choose weaker passwords.
- Trimming whitespace on blur without telling the user, so the value they see is not the value they typed.
- Set font-size to at least 16px on touch devices. iOS Safari zooms the viewport on focus for anything smaller, and the user has to pinch back out.
- Strip formatting yourself. Accept "4242 4242 4242 4242" and "+44 1632 960" — refusing spaces is the interface being lazy at the user’s expense.
- For a single-field form, Enter should submit. For a multi-field form, Enter should submit only from the last field or a designated one.
- A read-only field that holds an ID or a key should be selectable and have a copy button. Disabled is wrong: the user needs the value.
- Debounce async validation by 300–500ms. Validating on every keystroke means one request per character and a race between responses.
- Controlled inputs re-render the whole form on every keystroke. For large forms, keep state local to the field or use an uncontrolled form library.
- Auto-resizing a textarea reads scrollHeight, which forces a synchronous layout. Do it on input rather than on every render.
- Never run a regex with catastrophic backtracking on every keystroke — email validation regexes are a classic source of this.
