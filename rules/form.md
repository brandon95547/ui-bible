# Form

Fields are solved. Forms are not — the layout, the validation timing and the number of questions are what decide whether anyone finishes.

Also called: Fieldset, Wizard, Multi-step Form.

## Sizes

| Size | Height | Gap | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Form width | — | — | — | 30–36rem | — | One column. The whole field stays in one eye span. |
| Wide form | — | — | — | 48rem | — | Only when paired rows genuinely need it — address, card details. |
| Label → control | — | 6px | — | — | — | Close enough to be owned by the field. |
| Field → field | — | 20px | — | — | — | Must be clearly larger than the label gap. |
| Group → group | — | 24–32px | — | — | — | Roughly double the field gap. |
| Control height | 36px (md) / 44px (lg) | — | — | — | 44px | lg on touch and for the primary action. |
| Actions row | 40px | 10px | — | — | — | Page form: left, primary first. Dialog or drawer: right, primary last. |
| Inline pair | — | — | 9rem each | — | — | Below this, stack them — a 5rem field looks broken. |

## Parts

- **Form width** (30–36rem): Wide enough for a real value, narrow enough that the label, the field and the error stay in one eye span. A field stretched across a 1440px window is harder to use, not easier.
- **Legend** (--text-h4): A real <legend> in a real <fieldset>. It is announced before every control in the group, which is how each field inherits its context for free.
- **Field gap** (16px): The rhythm inside a group. It has to be clearly larger than the 6px label-to-input gap, or the labels start looking attached to the field above.
- **Group gap** (24–32px): Roughly double the field gap. Proximity is the only grouping signal that works without a border, and it works better than one.
- **Label** (15px, 6px above): Above the field, always. Never inside it — a placeholder disappears at the exact moment the user needs it.
- **Description** (13px, muted, under the label): Static guidance, always visible. It must not vanish when an error appears; the error stacks under it rather than replacing it.
- **Error message** (12px danger, aria-live): Says what is wrong and what to do. "Invalid input" is an error message that helps nobody.
- **Optional marker** (“Optional”, not “*”): Mark whichever set is smaller. Most forms are mostly required, so marking the optional ones is less ink and less ambiguity — an asterisk means nothing without a legend.
- **Actions** (Under the fields, left-aligned, primary first): On the same edge as the labels, where the eye already is. In a dialog or drawer the buttons go right, primary last. Cancel is a tertiary button — giving it equal weight makes abandoning the form look like an equally good idea.

## Do

- **Validate on blur, then re-validate on keystroke.** Waiting until the user leaves a field means never being wrong before they have finished. Check only what was typed: a field someone tabbed through empty is not an error until they submit. Clearing the error as they fix it means the correction is confirmed the instant it happens.
- **Set autocomplete on every field.** It is the single highest-leverage attribute in a form. A browser filling six fields in one tap converts better than any redesign, and it is one attribute per field.
- **Say what the button does.** "Pay $40" and "Create account" tell the user what happens next. "Submit" tells them nothing at the exact moment they are deciding whether to trust you.
- **Mark the smaller set.** If most fields are required, mark the optional ones. An asterisk is a convention that needs a legend to explain it; the word "Optional" needs nothing.
- **Move focus to the first error on submit.** Otherwise the user presses the button and nothing appears to happen — the errors are above them, off screen. On a short form, focus the first bad field and announce the summary. On a long one, focus the summary, with a link to each field.
- **Keep the input type honest.** inputMode="numeric" raises a keypad instead of a keyboard on a phone. On a card form that is the difference between four taps and forty.
- **Show a save bar when a page has unsaved changes.** The first edit brings up one bar: Unsaved changes, with Discard and Save. A long form hides its own Save button. Leaving with changes asks first.
- **Let people check before anything costly.** Before an order, a payment, a contract or a deletion: make it reversible, or show everything on one screen to review.
- **Offer a second way to prove someone is human.** A distorted-text puzzle cannot be the only way in. Allow paste and password managers at every step, including two-factor.
- **Put the fields first on a sign-in page.** The phone’s keyboard covers the lower half. A logo, a headline and social buttons above the fields push Sign in behind it.

## Don’t

- **Do not validate on every keystroke.** The user types "a" and the form says their email is invalid. It is technically correct and completely useless — the form is wrong more often than they are.
- **Do not disable the submit button.** A grayed-out button with no explanation is a dead end: nothing says which field is the problem. Leave it enabled, and let pressing it produce the answer.
- **Do not use the placeholder as the label.** It vanishes the moment the user starts typing — precisely when they need to check what they were asked. It also fails contrast in almost every implementation.
- **Do not clear the form on error.** Wiping a password, a card number or a long message because one field failed is the fastest way to lose someone who was ready to finish.
- **Do not split a short form into steps.** A wizard adds ceremony, state and a back button. Six fields do not need any of it — steps are for chapters, not for hiding length.
- **Do not put a Save button on a page of switches.** Switches are independent, so each saves as it is flipped. Text, checkboxes, radios and selects do need Save, because arrowing through them changes the value. Never mix the two ways in one form.
- **Do not ask for the same thing twice.** Fill it in, or offer Same as delivery address. This is a WCAG 2.2 rule.
- **Do not add a Reset or Clear button.** It gets pressed by mistake and destroys the work.
- **Do not act just because a value changed.** A select that opens a page on change is triggered by the arrow keys. Add a button.
- **Do not let a session end without warning.** Say so at least 20 seconds ahead, with one button to stay.

## Accessibility

- Error text at 13px must reach 4.5:1. Red on white is a common failure — --ds-danger-text is the corrected value, not the raw ramp color.
- The invalid state must not be carried by the border color alone. Ours changes the border and adds a message with an icon, so it survives grayscale and color blindness.
- Placeholder text is text, so it needs 4.5:1 too. That makes it look like a filled-in answer, which is one more reason to put hints under the label instead.
- Key Tab: Moves to the next control in DOM order. That order must match the visual order — a two-column layout is the usual place this breaks.
- Key Enter: Submits, from any single-line input. A form that only submits from the button breaks a reflex everyone has.
- Key Space: Toggles checkboxes, radios and switches.
- Key ↑ ↓: Moves within a radio group — the group is one tab stop, not one per option.
- Key Escape: Closes an open dropdown without leaving the field.
- `<label for>` on Every control: A real label, not a styled span. It also makes the label a click target, which doubles the size of every checkbox.
- `aria-describedby` on Controls with a hint or error: Points at both the description and the message. Announced after the label, so the user hears the field, then the guidance, then the problem.
- `aria-invalid` on Failing controls: The programmatic half of the error state. The red border is the other half, and neither is sufficient alone.
- `role="alert"` on The error summary: Announces the summary on submit failure without moving focus. Then move focus deliberately to the first invalid field.
- `<fieldset> / <legend>` on Each group: The legend is announced before every control in the group. This is how a radio group gets a name, and there is no ARIA substitute worth using.
- `autocomplete` on Every field with a standard purpose: WCAG 1.3.5 requires it. It is also the single biggest completion-rate win available.
- Focus: Focus is visible on every control, never removed, and never moved while the user is typing. On submit failure it goes to the first invalid field — one deliberate move, after the summary has been announced. Auto-focusing the first field on page load is acceptable on a dedicated form page and hostile anywhere else, because it scrolls the page for anyone who arrived to read.
- Each field announces as "Email, edit text, required, receipts and password resets go here" — label, role, state, then description.
- The error must be in the accessibility tree, not only in color. aria-describedby plus aria-invalid does this; a red border alone does not.
- Announce the summary on submit failure with role="alert", then move focus. Doing both at once means the announcement is cut off by the focus change.
- Do not use aria-live on a field that validates per keystroke — it produces a stream of interruptions as the user types.
- Group related controls in a real fieldset. Without it, a screen-reader user hears eight unrelated radio buttons.
- Touch: Controls are 44px tall on touch. Labels are click targets, which matters most for checkboxes and radios. inputMode raises the right keyboard — numeric for cards and codes, email for addresses — and the submit button is full-width, because a right-aligned button on a phone is in the corner the thumb reaches last.

## Notes

- Validating on keystroke, so the form is wrong before the user is.
- A disabled submit button with no indication of what is missing.
- Placeholder text used as the label.
- Two columns for fields that are not related, splitting the eye path and orphaning the right-hand column.
- Clearing entered data — especially passwords and card numbers — after a failed submit.
- A settings page with a Save button nobody presses.
- Missing autocomplete attributes, which is both a WCAG failure and a measurable conversion loss.
- Error messages that say what is wrong but not what to do about it.
- Count the fields, then remove one. The question you cannot justify is costing you completions, and no styling recovers it.
- Order fields by how easy they are to answer. Name and email first builds momentum; asking for a VAT number first loses people who would have finished.
- Save drafts on any form longer than about six fields. Recovering a half-finished form after a lost connection converts far better than starting again.
- Show the format before it fails, in the hint under the label. A placeholder disappears the moment someone types.
- Never reject a phone number, postal code or name for its format alone. Normalize what you can, and accept the rest — those validators reject real people constantly.
- One primary action per form. Two buttons of equal weight at the bottom is a decision the user should not have to make.
- Keep field state uncontrolled where you can. Re-rendering a thirty-field form on every keystroke is the usual cause of typing lag in a checkout.
- Debounce anything that hits the network — username availability, address lookup — at around 300ms, and never block typing on it.
- Do not validate the whole form on every change. Validate the field that changed, and the whole form only on submit.
- Autofill fires change events for many fields at once. Batch the resulting validation, or the form flashes errors during a browser fill.

## Sources

- [Nielsen Norman: web form design](https://www.nngroup.com/articles/web-form-design/)
- [Nielsen Norman: placeholders](https://www.nngroup.com/articles/form-design-placeholders/)
- [Primer: saving](https://primer.style/product/ui-patterns/saving/)
- [Carbon: forms](https://carbondesignsystem.com/patterns/forms-pattern/)
- [W3C: redundant entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)
- [W3C: accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)
