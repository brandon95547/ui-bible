# Chip

The interactive cousin of the badge. Filter chips toggle, input chips are removable tokens, and both are 28px so they never read as buttons.

Also called: Filter Chip, Token, Facet, Removable Tag.

## Sizes

| Size | Height | Padding | Radius | Icon | Gap | Type | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 24px | 0 8px | full | 12px | — | 13px | 44px (padded) | Inside inputs as tokens, and in dense table toolbars. |
| Medium | 28px | 0 10px | full | 13px | — | 15px | 44px (padded) | The default. Filter bars and applied-filter rows. |
| With remove | 28px | 0 4px 0 10px | — | — | 6px | — | — | Right padding drops to make room for the 18px remove button. |
| With avatar | 28px | 0 10px 0 6px | — | — | 6px | — | — | Left padding drops so the 20px avatar sits flush inside the pill. |

## Parts

- **Height** (28px (md), 24px (sm)): Between a badge and a button. Interactive but clearly secondary to the page’s actual actions.
- **Padding** (10px, 6px when adorned): Reduced on the side that carries an icon or avatar, so the adornment does not push the label off-center.
- **Selected state** (Tint + accent border + accent text): Three changes at once. A tint alone is too subtle in a wrapped row of a dozen chips.
- **Remove button** (18px, its own focus target): A separate focusable element with its own accessible name — "Remove Production", not "Remove". It must stop propagation so removing does not also toggle.
- **Row gap** (8px): Enough that the pills read as separate objects rather than one long bar, and enough that adjacent focus rings do not collide.
- **Shape** (Fully rounded): Shared with badges. The height difference and the hover state are what distinguish them, not the silhouette.

## Do

- **Show the effect of the filter.** A chip that toggles with no visible consequence leaves the user unsure whether it did anything. A live result count is the cheapest possible feedback.
- **Give the remove button its own name.** "Remove" repeated twelve times is useless to a screen-reader user. "Remove Production" tells them exactly what disappears.
- **Support Backspace in chip inputs.** Every user has learned this from email "To" fields. It costs three lines and its absence is felt immediately, even by people who cannot say what is wrong.
- **Offer Clear all once several are active.** Removing six filters one at a time is six clicks and six re-renders. The escape hatch should appear as soon as more than one is active.

## Don’t

- **Do not use a chip for an action.** Chips set values. A chip that deletes something or navigates away breaks the mental model, and it is a small, low-contrast target for a consequential action.
- **Do not let the active set become invisible.** Filters applied in a hidden panel with no echo above the results is the classic "why is my list empty?" bug. The user has no way to see what is excluding everything.
- **Do not wrap chips onto four lines.** A filter bar taller than the results is not a filter bar. Past about eight, collapse into a "+5 more" popover or move to a proper filter panel.
- **Do not make the remove button the whole chip.** If clicking anywhere removes it, the user cannot click the chip to edit or re-select. The × is a separate target for exactly that reason.

## Accessibility

- The unselected border must reach 3:1 — it is the only thing showing an interactive object is present.
- Selected chips change fill, border and text color together, so the state survives grayscale.
- The remove × must reach 3:1 against the chip fill. At 11px it is easy to make it too faint.
- Key Tab: Moves to each chip, then to its remove button. Both are focusable.
- Key Space / Enter: Toggles a filter chip.
- Key Backspace / Delete: On a focused removable chip, removes it and moves focus to the next one.
- Key Backspace: In a chip input with an empty field, removes the last token.
- Key ← / →: Optional roving focus across a long chip row, so Tab does not stop twenty times.
- `aria-pressed` on Filter chips: They are independent toggles. aria-selected would imply a single-selection listbox.
- `aria-label` on The remove button: Must include the value: "Remove Production". A bare "Remove" is useless in a row of twelve.
- `aria-live="polite"` on The result count: Announces the effect of the filter. Without it, a screen-reader user toggles a chip and hears nothing.
- `role="group"` on A filter bar: With aria-label="Filters", so the whole bar can be skipped or targeted.
- `aria-describedby` on A chip input: Points at the "Enter or comma to add" instruction.
- Focus: The chip and its remove button are separate focus stops. Removing a chip must move focus to the next chip, or to the input if it was the last one — never to <body>.
- A filter chip announces as "Production, toggle button, pressed". The word "pressed" is what aria-pressed buys you.
- After removing a chip, announce what happened: "Production removed, 2 filters remaining".
- In a chip input, announce the token count so the user knows how many recipients they have added without tabbing through all of them.
- Touch: A 28px chip needs a padded 44px target. In a wrapped row, keep the row gap at 8px so adjacent chips are not mis-tapped, and make the remove button at least 24px on touch.

## Notes

- Using aria-selected instead of aria-pressed, which makes assistive tech describe a multi-filter bar as a single-choice list.
- Letting the remove button’s click bubble to the chip, so removing also toggles the filter.
- Losing focus to <body> after removing a chip, which drops a keyboard user back to the top of the page.
- Giving every remove button the accessible name "Remove", so a screen-reader user hears twelve identical buttons.
- Making a chip look selected on hover, so users cannot tell which filters are actually active while the pointer is in the bar.
- Order filter chips by usage, not alphabetically. The two or three that everyone uses should be first and never move.
- Persist the active filter set in the URL. Filters that vanish on refresh cannot be shared or bookmarked, which is most of what filters are for.
- When a filter yields zero results, keep the chips visible and put the "clear filters" action inside the empty state. The user needs the escape hatch where they are looking.
- Chip inputs should accept a pasted comma- or newline-separated list and split it into tokens. People paste ten emails at once far more often than they type them.
- Debounce the query that filter chips trigger by about 200ms. Toggling three chips quickly should be one request, not three.
- For a very long chip row, use roving tabindex so Tab does not stop twenty times before reaching the results.
- Avoid animating chip layout on toggle. A wrapped row reflows when a chip changes width, and animating that reflow is both expensive and disorienting.
