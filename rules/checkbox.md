# Checkbox

Independent on/off choices, staged until submit. The indeterminate state is what makes a parent checkbox honest about a partial selection.

Also called: Tickbox, Check Input.

## Sizes

| Size | Height | Radius | Icon | Gap | Type | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 16px | 4px | 11px | 10px | 14px | — | 44px (row) | Table row selection and dense lists only. |
| Medium | 18px | 4px | 13px | 10px | 14px | — | 44px (row) | The default everywhere else. |
| With description | 18px | — | — | 10px | 14px / 13px | 60ch | — | Adds a second line. Keep the description to one line where possible. |

## Parts

- **Box size** (18 × 18px): The smallest square where a checkmark reads as a checkmark. 16px is available as the small size for dense tables and nowhere else.
- **Corner radius** (4px · --radius-xs): Square-ish on purpose. A round checkbox reads as a radio, and users answer the wrong question.
- **Box to label gap** (10px): Wide enough that the checkmark and the first letter do not visually merge; narrow enough that they stay one unit.
- **Optical offset** (2px from the top): The box aligns with the cap height of the first line, not the line box. Centering on the line box drops it visibly low.
- **Checkmark** (13px, 3.2 stroke): Heavier stroke than a normal icon. At 13px a 1.75 stroke disappears against a saturated fill.
- **Check animation** (scale 0.5 → 1, 140ms): The mark scales up from the center as the fill lands. It reads as the box accepting the input rather than the mark being pasted on.

## Do

- **Make the label part of the target.** A real <label for> means clicking the text toggles the box. It turns an 18px target into a 200px one at no cost, and it is the single biggest usability difference between a good and a bad checkbox.
- **Write labels as positive statements.** "Do not send me email" checked means no email — a double negative the user has to unpick. Always phrase the checked state as the thing that happens.
- **Use indeterminate for a partial parent.** A parent that shows unchecked when three of five children are selected is lying. Indeterminate is the only honest representation, and users understand it immediately.
- **Stack vertically.** One left edge means one fixation per option. A horizontal row forces the eye to jump between differing label widths and makes it ambiguous which label belongs to which box.

## Don’t

- **Do not use a checkbox for an instant setting.** A checkbox implies a pending change. If the value saves the moment it is clicked, a switch communicates that correctly and a checkbox does not.
- **Do not use checkboxes for a single choice.** Multiple checkboxes where only one may be selected forces the user to discover the rule by trying it. Radio buttons express it in the shape of the control.
- **Do not pre-check a consent box.** Pre-checked marketing consent is unlawful under GDPR and, more simply, it is not consent. Any box that grants a permission starts unchecked.
- **Do not hide the box and style a div.** A styled div loses keyboard support, form participation, indeterminate, and the native accessibility tree. Keep the real input and style it with appearance: none.

## Accessibility

- The unchecked border must reach 3:1 against the surface — it is the only thing showing the control exists.
- The checkmark must reach 3:1 against the checked fill. White on our accent is 4.6:1 in dark and 5.7:1 in light.
- Never signal a checked state with fill color alone. The checkmark is the redundant encoding.
- Key Tab: Moves to each checkbox. Unlike radios, every checkbox in a group is tabbable.
- Key Space: Toggles. Enter does not activate a checkbox — that is native behavior, not a bug.
- `<input type="checkbox">` on The control: Native gives role, state, keyboard and form participation with zero ARIA.
- `<label for>` on The label: Provides the accessible name and extends the hit area. Not optional.
- `indeterminate` on The DOM property: There is no HTML attribute. It must be set in JavaScript, and it maps to aria-checked="mixed".
- `aria-describedby` on The input: Points at the description, so it is announced after the label.
- `aria-invalid` on The input: For a required consent box that was not checked.
- `<fieldset> + <legend>` on A group: The legend is announced before every option, giving each one its context.
- Focus: The ring is on the box, not the whole row. A ring around the full label block makes it ambiguous which of several stacked options is focused.
- Announced as "checkbox, checked" or "checkbox, not checked". Indeterminate announces as "mixed".
- The description must be wired with aria-describedby — visual proximity means nothing to a screen reader.
- For a parent/child tree, announce the count in the parent’s description: "3 of 5 selected".
- Touch: The clickable row is at least 44px tall on coarse pointers even though the box is 18px. Adjacent checkboxes need 8px of clear space between their rows.

## Notes

- Trying to set indeterminate as a JSX attribute. React passes unknown attributes through to the DOM as strings; it must be assigned as a property in an effect.
- Using Enter to toggle. Native checkboxes respond to Space only, and overriding that surprises keyboard users.
- Putting the label before the box in the DOM to get a right-aligned layout. Use flex ordering instead, so the reading order stays correct.
- Making the entire row a click target including a nested link, so clicking the link also toggles the checkbox.
- Order options by likelihood or by an existing convention, not alphabetically. Alphabetical order is only correct when the user already knows exactly what they are looking for.
- For a "select all" that spans pages, say what it selects: "All 25 on this page" and "All 1,432 matching" are different actions and must be separate controls.
- A required consent checkbox should be validated on submit, not on blur. Blurring a checkbox the user has not decided about yet is not a mistake.
- Keep descriptions to one line. A checkbox with a paragraph attached is a decision that deserves a RadioCard or its own section.
- For a table with thousands of selectable rows, store selection in a Set and virtualize. Rendering ten thousand inputs blocks the main thread for hundreds of milliseconds.
- Derive indeterminate during render rather than storing it. A stored third state inevitably drifts out of sync with the children.
- Avoid a state update per checkbox in a large group — batch into one array update so the group re-renders once.
