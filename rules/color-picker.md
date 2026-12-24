# Color Picker

Swatches first, spectrum second, hex field always. Most color choices are a pick from a set, not an exploration of a gamut.

Also called: Swatch Picker, Eyedropper, Hex Input.

## Sizes

| Size | Height | Gap | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- |
| Swatch | 24px | 6px | 24px | 44px on coarse pointers | The primary control. Twelve fit comfortably on one row at this size. |
| Compact panel | — | — | 208px | — | Swatches and a hex field only. No spectrum. |
| Default panel | — | — | 240px | — | Swatches, spectrum, hex field and contrast readout. |
| Spectrum | 80px | — | — | — | Secondary by design. Taller makes it look like the main event. |
| Preview chip | 32px | — | 32px | — | Beside the hex field, showing the parsed value rather than the typed text. |

## Parts

- **Swatch** (24 × 24px, 6px gap): Large enough to judge the color, small enough that twelve fit on one row. Below 20px, similar hues become indistinguishable.
- **Selection** (Ring + offset, plus a check): A ring rather than a border, so the swatch never changes size and the row does not jump as the selection moves. The check is the second, non-color signal.
- **Light-swatch border** (1px on pale colors): A white swatch on a white panel is invisible. Every swatch needs an edge that survives its own lightness.
- **Spectrum** (80px tall): Deliberately secondary. It is the escape hatch for a color not in the set, not the primary interface.
- **Hex field** (Monospace, uppercase): The exact, shareable value. Monospace so a column of hex codes aligns and so 0 and O cannot be confused.
- **Contrast readout** (Ratio + AA verdict): Against the surface the color will actually sit on. A number with no pass/fail verdict makes the reader do the work.
- **Eyedropper** (32px, when supported): Feature-detected. The EyeDropper API is not everywhere, and a dead button is worse than a missing one.

## Do

- **Lead with swatches.** Almost every real choice is one of a set. A named swatch is one click, reproducible, and something a colleague can name back to you.
- **Always include a hex field.** It is the only exact, paste-able, shareable representation, and the only precise path for a keyboard user.
- **Show contrast against the real surface.** It is the cheapest possible accessibility intervention: catching the failure while the color is being chosen rather than in an audit months later.
- **Give pale swatches an edge.** A white swatch on a white panel is invisible, and the user cannot tell whether the option exists or the picker is broken.

## Don’t

- **Do not make the spectrum the only path.** Dragging produces #6f66ee rather than #6366f1. Nobody can see the difference and nobody can reproduce it on purpose.
- **Do not let users pick status colors.** Red means failure because the system says so. Making that a preference breaks the meaning across every surface at once.
- **Do not identify colors by color alone.** A grid of unlabeled swatches is unusable for anyone with a color vision deficiency, and unnameable for everyone else.
- **Do not offer alpha unless it is used.** A transparency slider turns every chosen color into a value that behaves differently on every background — and users reach for it to make things "softer" when they wanted a lighter shade.

## Accessibility

- Every swatch needs an edge that survives its own lightness — a 3:1 border, or an inset ring on pale colors.
- The selection ring must reach 3:1 against both the swatch and the panel, which is why it is drawn with an offset.
- The selected state carries a check as well as a ring, so it does not depend on the ring being visible against that particular color.
- The contrast readout must state a verdict, not only a number. "3.1:1" leaves the reader to remember the thresholds.
- Key Tab: Reaches the swatch grid, the spectrum, the hex field and the eyedropper as separate stops.
- Key ← / → / ↑ / ↓: Moves between swatches, wrapping across rows. The grid is one tab stop with roving focus.
- Key Space / Enter: Selects the focused swatch.
- Key ← / →: On the spectrum, adjusts by one step. This serves the keyboard. WCAG 2.5.7 is separate: it needs a way to set the color with a single click or tap.
- Key Type: In the hex field, sets the value live as soon as the string parses.
- `role="radiogroup"` on The swatch grid: One value, mutually exclusive. Each swatch is role="radio" with aria-checked.
- `aria-label` on Each swatch: The name and the value: "Indigo #6366f1". A swatch with no name is unusable without color vision.
- `role="slider"` on Spectrum axes: With aria-valuenow and aria-valuetext, so hue and saturation are adjustable by keyboard.
- `aria-label` on The hex field: "Hex value". It is the precise path and must be findable.
- `role="status"` on The contrast readout: Announces the ratio and the verdict as the color changes, debounced.
- `aria-invalid` on The hex field: While the string does not parse, with the last valid color still applied.
- Focus: The swatch grid uses roving tabindex so Tab crosses it once. Selecting a swatch keeps focus on it, so the user can arrow to a neighbor and compare. The hex field keeps its caret when the value is set from elsewhere in the picker.
- Swatches announce as "Indigo #6366f1, radio button, selected, 1 of 8".
- Announce the contrast verdict when it changes: "4.8 to 1, passes AA for text".
- The spectrum should announce meaningfully — "hue 243 degrees" — rather than as a bare number between 0 and 360.
- Touch: Swatches need 44px targets, which usually means six per row rather than twelve. The spectrum needs a non-dragging alternative under WCAG 2.5.7: a click on the track, or a field to type in. Arrow keys do not count. And the hex field with a numeric-friendly keyboard is the most reliable path on a phone. The EyeDropper API does not exist on mobile at all, so feature-detect rather than assuming.

## Notes

- A spectrum with no hex field, so no value can be matched to a brand guideline.
- Unlabeled swatches, identifying colors by color alone.
- No edge on pale swatches, making white invisible on a white panel.
- A border rather than a ring for selection, so the grid jumps as the selection moves.
- Letting users override semantic status colors.
- An alpha slider nobody needs, producing values that behave differently on every background.
- A drag-only spectrum, failing WCAG 2.5.7.
- An eyedropper button on platforms with no EyeDropper API.
- Show recently used colors below the swatches. In any tool where people color many things, the last five cover most of the next choices.
- Suggest an accessible neighbor when the chosen color fails contrast — "try #4338ca" is far more useful than a red badge.
- Preview the color where it will actually be used, not only as a swatch. A brand accent looks different as a 4px focus ring than as a 24px square.
- Store one canonical format. Accepting hex, rgb and hsl on input is friendly; storing all three is a bug waiting to happen.
- For theme builders, derive the full ramp from the chosen color rather than asking for ten values. One decision, ten outputs.
- Throttle live preview updates to animation frames. Dragging the spectrum fires far more often than the screen refreshes.
- Compute contrast on a debounce, not per pointer event. The math is cheap but the re-render it triggers is not.
- Render the spectrum with CSS gradients rather than a canvas. It scales, it costs nothing, and it survives a device-pixel-ratio change.
- Do not put the picker panel in the DOM until it opens. Gradients and swatch grids are pure overhead when closed.
