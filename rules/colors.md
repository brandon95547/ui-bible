# Colors

Six ramps, five semantic roles, and one rule that outranks all of them: color is never the only thing carrying the message.

## Parts

- **Subtle fill** (14% alpha of the 400 step): Alpha, not a solid, so the same token works over a card, a table row, or a nested panel. A solid tint only matches one background.
- **Border** (34% alpha): Must reach 3:1 against the surrounding surface — WCAG 1.4.11 covers UI boundaries, not just text.
- **Status text and icon** (--ds-danger-text): A lighter ramp step than the base in dark mode and a darker one in light mode. This is the pair certified against the subtle fill.
- **Body copy** (--ds-fg-secondary): Deliberately neutral. Coloring the entire message red reduces legibility and makes the severity read as louder than it is.
- **Redundant encoding** (icon + heading text): The word "declined" and the triangle both carry the meaning. Remove the color entirely and nothing is lost.

## Do

- **Pair every color with a second signal.** Icon, dot, word, or position. The grayscale test above is the check: if the meaning survives, color is reinforcing. If it does not, color is load-bearing and the design excludes people.
- **Use the certified pair for text on a tint.** --ds-danger-text on --ds-danger-subtle is measured at ≥4.5:1 in both themes. Using the solid --ds-danger there lands around 3:1 and fails for body copy.
- **Let the surface ramp carry depth.** canvas → surface → raised → overlay is a four-step ladder of lightness. Depth read from surface color survives grayscale, high-contrast mode, and a phone in direct sunlight; a drop shadow does not.
- **Reserve the accent for one thing per view.** The brand color is a pointer. If the nav, the badge, the link, the chart and the button are all accent-colored, it has stopped pointing at anything and the primary action is camouflaged.

## Don’t

- **Do not signal state with color alone.** These three rows are identical to anyone with deuteranopia, anyone reading a grayscale export, and anyone whose monitor is badly calibrated. The information simply is not there.
- **Do not put solid status color behind body text.** Status colors are tuned to be noticeable, not readable. A paragraph on a solid amber block fails contrast in one theme and is uncomfortable in both.
- **Do not invent a color outside the ramps.** Every off-ramp hex is a value nobody can theme, nobody can audit for contrast, and nobody can find later. It will be copied into three more components before anyone notices.
- **Do not use pure black or pure white surfaces in dark mode.** Maximum contrast causes halation — light text on pure black smears for astigmatic readers, and the eye strains at the boundary. Our canvas is #0A0B0E and our brightest text is #EDEFF4.

## Accessibility

- Body text (under 24px regular / 18.66px bold) needs 4.5:1. Large text needs 3:1. UI boundaries and meaningful graphics need 3:1.
- Alpha fills must be composited against their actual background before measuring — a 14% tint measured against transparent is meaningless.
- Disabled controls are formally exempt, which is why "just disable it" is a way of hiding an accessibility problem rather than solving one.
- AAA (7:1) is the target for long-form reading surfaces. Our body text hits 13.8:1 in dark and 15.9:1 in light.
- Key ⌘I: Inspector Mode reports the live contrast ratio of anything you hover.
- `forced-colors: active` on Media query: Windows High Contrast Mode replaces your palette wholesale. Test it — anything conveyed only by background color disappears entirely.
- `color-scheme` on :root: Declares dark or light to the UA so native controls, scrollbars, the caret and autofill match your surface.
- `aria-label / visible text` on Status elements: The state must be readable. A green dot with no accessible name announces as nothing at all.
- Focus: The focus ring uses a fixed accent step chosen to clear 3:1 against every surface token in both themes — that is why it is --ds-focus-ring rather than simply reusing --ds-accent.
- Screen readers do not announce color. Any meaning encoded in a fill must also exist as text, an accessible name, or an icon with a label.
- Charts need direct labels or a data table alternative; a legend that maps color to series is useless without color vision.
- Touch: Color has no bearing on hit area, but low-contrast controls are measurably harder to acquire — users aim more slowly at targets they can barely see, which compounds Fitts’ Law.

## Notes

- Measuring contrast against the token value instead of the composited result. A 14% alpha over a dark card is not the color in the token.
- Using the same color for "selected" and "hover". The user cannot tell whether a row is currently selected or just under the cursor.
- Assigning status colors to chart series. A red line in a revenue chart reads as a failure even when it is just Q3.
- Reusing the warning amber for a brand highlight. Now every promotional banner in the product looks like a system alert.
- Design the dark theme first if your product is developer-facing, and the light theme first if it is consumer-facing. Whichever you build second will expose the places where color was doing structural work.
- When you need "one more" color, try changing lightness before changing hue. A second hue costs the user a new thing to learn; a lighter step of an existing hue costs nothing.
- The accent color should not appear in your empty states, your table borders, or your body text. If it does, it stops meaning "here is the action".
- Test on an OLED phone at minimum brightness and on a cheap IPS panel at maximum. Ramps that look smooth on a calibrated monitor often band badly on both.
- color-mix() and relative color syntax are resolved at computed-value time and are effectively free — you do not need to precompute tints into static hexes.
- Avoid animating background-color on large surfaces during scroll; paint cost scales with area. Animate opacity of an overlay instead.
- A gradient with many stops is more expensive to paint than a flat fill. On a full-page background, use at most two radial gradients at low alpha.
