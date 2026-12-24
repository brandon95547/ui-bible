# Rating

Collecting or displaying a score. Read-only and interactive share an anatomy and almost nothing else — one is an input, the other is output.

Also called: Stars, Score, NPS.

## Sizes

| Size | Icon | Gap | Type | Touch | Use |
| --- | --- | --- | --- | --- | --- |
| Small | 14px | 4px | — | — | Table rows, card metadata, search results. Read-only in practice. |
| Medium | 20px | 4px | — | 44px padded | The default for collecting a rating in a form. |
| Large | 28px | 6px | — | 44px padded | When the rating is the question the page is asking. |
| Label | — | 8px from the symbols | 14px | — | Always present in the interactive form. |
| Count | — | — | 13px | — | Beside the average. An aggregate without a count is not comparable to anything. |

## Parts

- **Symbol size** (14 / 20 / 28px): Below 14px the fill state stops being legible at a glance, which is the only thing the symbol has to communicate.
- **Gap** (4px): Tight enough that five stars read as one value, wide enough that adjacent targets are not mis-tapped.
- **Filled color** (--ds-warning): Deliberately not the accent. A rating is not a primary action, and amber is the color users already associate with a score.
- **Empty color** (--ds-border-strong): Outlined, not hidden. The unfilled stars are what make "4 of 5" readable rather than "4 stars".
- **Text label** (Beside, body-sm): The part that makes the score portable between people. It updates live as the user hovers or arrows.
- **Hit area** (44px on touch): Padding, not a bigger symbol. On a phone, five 20px targets 4px apart is a coin flip between two scores.
- **Fractional fill** (Clipped overlay): Read-only only. A user cannot deliberately choose 4.2, so fractional fills belong to aggregates and never to input.

## Do

- **Make the read-only version a single image.** Five buttons in a product card is five tab stops for something nobody can click. role="img" with one label is the whole component.
- **Use a radiogroup for the interactive version.** One value, mutually exclusive, one tab stop with arrows inside. Five independent buttons announce as five unrelated controls.
- **Put a word beside the number.** Your 3 and mine differ by half a point. "Good" is the same for both of us, and it works for anyone not counting filled shapes.
- **Show the count with any average.** A 5.0 from one person and a 4.6 from nine hundred are not the same claim, and the stars alone cannot tell them apart.

## Don’t

- **Do not make a display rating focusable.** Five tab stops in a card with one real action, and a screen reader announcing a form control that does nothing when activated.
- **Do not allow half stars on input.** Nobody deliberately means 3.5 rather than 3 or 4, and hitting a 10px half-target on a phone is chance. Fractions belong to aggregates.
- **Do not use five stars for a yes/no question.** It asks for precision the user does not have and cannot express. Two buttons collect the same signal with no ambiguity.
- **Do not collect a score with no way to explain it.** A wall of 2s tells you something is wrong and nothing about what. One optional text field after the rating is where the actual information is.

## Accessibility

- Filled and empty symbols must differ by more than color. The fill itself is the second signal, which is why empty stars are outlined rather than a paler amber.
- The empty outline owes 3:1 against the background — it defines the scale’s length.
- The text label owes 4.5:1, and it is what carries the meaning when the symbols cannot be seen at all.
- In forced-colors mode the fill collapses. Provide a border or shape difference so filled and empty stay distinguishable.
- Key Tab: Enters the group once, on the current value. One stop for the whole rating.
- Key ← / ↓: Decreases by one. → / ↑ increases.
- Key Home / End: Jumps to the lowest or highest rating.
- Key Space / Enter: Selects the focused rating. Pressing the current value again clears it, which is the only way to undo a mis-click.
- Key 1–5: Optional direct entry. Cheap to add and the fastest path for anyone who knows their answer.
- `role="radiogroup"` on The interactive container: With aria-label naming what is being rated. Five buttons is the wrong model and announces wrongly.
- `role="radio" + aria-checked` on Each symbol: With a label like "3 of 5 — Good". A bare "3" is meaningless read aloud.
- `role="img"` on The read-only version: With one aria-label — "4.2 out of 5, from 912 reviews" — and the symbols aria-hidden.
- `aria-live="polite"` on The text label: So the word updates audibly as the user arrows through the scale.
- `aria-hidden` on The individual symbols in read-only mode: They are decoration once the group carries the label.
- Focus: Roving tabindex across the group: only the current value is tabbable. After selection focus stays on the chosen symbol so the user can immediately adjust — moving focus to the next field on selection removes the chance to correct.
- The interactive group announces as "Deployment experience, radio group" then "4 of 5 — Very good, selected".
- The read-only version announces as one string: "4.2 out of 5, from 912 reviews". Never as five separate images.
- Announce the word, not just the number, when the value changes. "Very good" is more informative than "4" and takes no longer to say.
- Touch: Five 20px targets 4px apart is a coin flip on a phone. Add padding to reach 44px per symbol — the symbols stay the same size, the targets grow and overlap the gaps. Do not implement drag-across-to-rate: it conflicts with page scrolling and gives no way to confirm the value before releasing.

## Notes

- Focusable stars in a read-only display, adding five tab stops per card.
- Five independent buttons instead of a radiogroup, announcing as unrelated controls.
- Half-star input, where a 10px target is chance rather than choice.
- No text label, so the number means something different to every person.
- An average with no count, which cannot be compared to anything.
- No way to clear a rating, making a mis-click permanent.
- Color as the only difference between filled and empty, which disappears in grayscale and in forced-colors mode.
- Follow a low rating with an optional text field, shown conditionally. The score tells you something is wrong; the sentence tells you what.
- Let a user clear their rating by pressing the current value again. Without it, a mis-click is permanent and they will abandon the form.
- Round displayed averages to one decimal place. Two implies a precision that a five-point scale does not have.
- Show the distribution, not just the average, wherever there is room. A 3.0 made of 1s and 5s is a completely different product from a 3.0 made of 3s.
- Never pre-select a default. A pre-filled rating collects the default from everyone who does not notice it.
- Render read-only ratings as inline SVG rather than an icon component per star. In a list of two hundred products that is a thousand components for something that never changes.
- Memoize the fill calculation on the value. It runs once per symbol per render and is trivially cacheable.
- Submit optimistically and reconcile. A rating is low-stakes, and waiting for a round trip to show the star filled makes the control feel broken.
