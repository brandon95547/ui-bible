# Number Input

Constrained numeric entry with steppers, clamping and locale formatting — and no scroll-wheel surprises.

Also called: Spin Button, Numeric Stepper, Quantity Input, Currency Input.

## Sizes

| Size | Height | Padding | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 6px 0 10px | 14px | 5.5rem | — | Table cells and dense filter bars. |
| Medium | 36px | 0 8px 0 12px | 16px | 7rem | — | The default. |
| Large | 44px | 0 10px 0 14px | 17px | 8rem | — | Touch-first layouts and checkout quantities. |
| Stepper | 16px | — | — | 20px | 44px combined on coarse pointers | Stacked. Disabled at the bounds, never removed. |
| Currency | — | — | — | 9rem | — | Extra room for the symbol prefix and two decimal places. |

## Parts

- **Field width** (7–10rem): Sized to the widest expected number plus the steppers. A number field stretched to the form width claims a magnitude it will never hold.
- **Alignment** (Right, tabular figures): Units line up vertically in a column of fields, so magnitude becomes readable as shape. Tabular figures stop the value shifting as digits change.
- **Steppers** (20 × 16px, stacked): Stacked rather than flanking, so the field stays compact and the value keeps its full width. Below 20px, ±1 becomes a test of accuracy.
- **Bound behavior** (Disabled, never hidden): A stepper that vanishes at the limit shifts the layout and removes the only signal that a limit exists.
- **Unit suffix** (Muted, inside the field): Part of the control, not the value. It removes the ambiguity a label alone leaves — 30 seconds or 30 milliseconds.
- **Step** (Matches how people think): 1 for replicas, 5 for percentages, 100 for a budget. If a common value takes more than five presses, the step is wrong.

## Do

- **Clamp on blur, not per keystroke.** Typing "25" into a max-12 field passes through "2". Clamp as they type and the field fights every character after the first.
- **Disable the steppers at the bounds.** It is the only affordance that says a limit exists. Hiding them shifts the layout at exactly the moment the user has reached the edge.
- **Put the unit in the field.** "Timeout: 30" is seconds or milliseconds depending on who reads it. A suffix inside the control removes the guess for everyone.
- **Set inputmode, not just type.** inputmode="decimal" gives mobile users a numeric keypad without inheriting type="number"’s scroll-stepping and its empty-string-on-invalid behavior.

## Don’t

- **Do not let the scroll wheel change the value.** A user scrolling the page past a focused field silently changes a number they never touched, and they find out at submit. Blur on wheel, or prevent it outright.
- **Do not use it for identifiers.** Phone numbers, card numbers and PINs are digit strings, not quantities. Steppers are meaningless on them, and leading zeros get eaten.
- **Do not stretch it to the form width.** Field width is a hint about magnitude. A full-width field for a value between 1 and 12 reads as a place to type a large number.
- **Do not make the steppers the only way to reach a value.** Stepping from 0 to 300 in fives is sixty presses. The field must always accept a typed value, and a big range needs presets rather than patience.

## Accessibility

- Stepper glyphs at 13px owe 4.5:1 — they are small and they are the control.
- A stepper disabled at its bound may use the disabled tone, and the bound must also be conveyed by aria-valuemin/max rather than by color alone.
- The unit suffix is content and owes 4.5:1. It is frequently the only thing telling the user what the number means.
- Key ↑ / ↓: Increments and decrements by step. The native behavior of a spinbutton, and users expect it.
- Key Page Up / Page Down: Steps by a larger amount — ten steps by convention. Free to add and invaluable on a wide range.
- Key Home / End: Jumps to min or max when both are defined.
- Key Tab: Leaves the field. The steppers are not separate tab stops — arrows already do their job.
- Key Scroll wheel: Nothing. Must be explicitly suppressed, or a page scroll changes a focused field.
- `role="spinbutton"` on The field: Implicit on input[type=number]; explicit when using type="text" with inputmode.
- `aria-valuenow / valuemin / valuemax` on The field: How the range reaches a screen-reader user. Disabled steppers do not communicate bounds on their own.
- `aria-valuetext` on The field: For values that need units or formatting: "30 seconds", "$2,400". A bare "30" is ambiguous read aloud.
- `aria-label` on Each stepper: "Increase replicas" / "Decrease replicas". A bare "+" is not a name.
- `aria-hidden` on The steppers: A defensible alternative — arrow keys already provide the function, and hiding them removes two redundant stops from the screen-reader path.
- `inputmode="decimal"` on The field: Gives a numeric keypad on mobile without inheriting type="number"’s behavior.
- Focus: Focus stays on the field when a stepper is pressed — the steppers act on the field, they do not take focus from it. The focus halo must be visible around the whole control, including the stepper column.
- The field announces as "Replicas, spin button, 3, minimum 1, maximum 12". That single announcement is where the range comes from.
- Use aria-valuetext whenever units or formatting matter, or "2400" is read as a bare number rather than a budget.
- Announce a clamp when it happens: "Adjusted to the maximum of 12". Silently correcting a value the user typed is the most confusing thing this control can do.
- Touch: Steppers need a 44px combined target on coarse pointers, which usually means widening the column rather than growing the glyphs. Set inputmode so the numeric keypad appears — a full keyboard for a field that only accepts digits is a small insult repeated on every use. Quantity steppers in a cart are one of the few places large flanking +/− buttons beat the stacked layout.

## Notes

- Scroll-wheel stepping, silently changing a focused field while the user scrolls the page.
- Clamping on every keystroke, so an out-of-range number cannot be typed at all.
- Using it for phone or card numbers, where steppers are meaningless and leading zeros vanish.
- Hiding steppers at the bounds, shifting the layout and removing the only sign a limit exists.
- Treating type="number"’s empty string on invalid input as "the user cleared the field".
- No inputmode, so mobile users get a full keyboard for a digits-only field.
- Steppers with no accessible name, announced as "button, button".
- Format on blur, edit raw on focus. "$2,400.00" is right for reading and hostile to edit; showing "2400" while focused removes the fight with the cursor.
- Offer presets alongside the field for wide ranges — 30s / 1m / 5m beside a timeout is worth more than any step size.
- Select the whole value on focus for fields users usually replace rather than adjust. Not for ones they nudge, where it destroys the current value on a stray keypress.
- Accept pasted values with symbols and separators — "$1,200" should become 1200 rather than being rejected. People paste from spreadsheets constantly.
- Never use 0 as a placeholder. It is indistinguishable from a real value, and users submit it without realizing they never chose it.
- Hold the draft as a string in local state and lift the parsed number on blur. Parsing on every keystroke in a large form re-renders everything for a value nobody has finished typing.
- Debounce any request the value triggers by about 400ms, or holding the stepper fires one request per repeat.
- Add press-and-hold acceleration on the steppers for wide ranges, capped so it never overshoots past the bound.
