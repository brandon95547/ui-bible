# Light Theme

The other half of the product. Every surface is white, so lightness cannot express depth — shadows and hairlines do all of the work, and the brand color has to get darker.

## Parts

- **Sunken page** (#F4F6F8): A very slightly gray page makes a white card read as elevated with almost no shadow. It is the single cheapest depth trick in light UI.
- **White card** (#FFFFFF + e2): Pure white is correct here — it is the top of the stack, not a text background competing with a light foreground.
- **Hairline** (ink at 7% alpha): Does far more work than in dark mode. A shadow alone leaves a soft, undefined edge on white; the hairline is what makes it crisp.
- **Inset** (#F7F8FA): Barely off-white. Going darker to mimic the dark theme produces a gray box that reads as disabled.
- **Shadow** (Softer, wider, lower alpha): Light shadows spread further and sit at 6–16% rather than 32–66%. A dark-mode shadow on white looks like a hard, dirty smudge.

## Do

- **Put white cards on a gray page.** A card that is lighter than its background reads as elevated before any shadow is applied. It is the light-theme equivalent of the dark-theme surface ramp.
- **Darken brand and status colors.** White text needs 4.5:1. Most brand colors tuned for dark backgrounds land around 3:1 on white, which is a straightforward failure on the primary button.
- **Lean on hairlines.** On white, a shadow alone gives a soft, undefined edge. A 7% ink hairline is what makes a card look crisp, and it is the only thing that survives High Contrast Mode.
- **Use the 700 step for text on tints.** A pale 10% tint plus a 500-step text color lands around 3:1. The 700 step is the pair that clears 4.5:1, which is why -text exists as its own token.

## Don’t

- **Do not invert the dark theme.** Inversion gives you a gray page, gray cards, a washed-out brand color and shadows that are far too heavy. The two themes share names, not values.
- **Do not reuse dark-mode shadows.** A 60%-alpha shadow on white is a dirty smudge, not depth. Light shadows are 6–16% alpha and spread much further.
- **Do not make the inset gray.** A #E4E7EC input reads as disabled. In light mode the field boundary comes from the border, not from a darker fill.
- **Do not use pure black text.** #000 on #FFF is 21:1 and produces the same halation problem in reverse. #171A20 is 15.9:1 and noticeably more comfortable over a long document.

## Accessibility

- Light themes fail on the same pairs that dark themes pass, and vice versa. Every pair must be verified independently in each theme.
- The usual light-mode failure is a mid-tone brand color with white text on the primary button. Check that one first.
- Hairlines at 7% alpha do not meet 3:1 and do not need to — they are decorative. Any border that is the only boundary of a control must be --ds-border or stronger.
- Key ⌘K → theme: The theme switch is in the command palette, reachable without a pointer.
- `color-scheme: light` on [data-theme="light"]: Keeps native controls, scrollbars and autofill consistent when a light island sits inside a dark app.
- `prefers-color-scheme` on Media query: Sets the initial value only. An explicit user choice must win and must persist.
- `forced-colors` on Media query: High Contrast Mode discards your palette. The hairline and the semantics are what survive.
- Focus: The light focus ring is #6A55F2 — the same value as the accent, because on white it already clears 3:1 against both the button and the page.
- Theme is invisible to assistive technology. It must never be a carrier of meaning.
- Touch: Light interfaces are typically used in bright environments where glare reduces effective contrast. Do not design to the AA minimum here — aim higher on anything read outdoors.

## Notes

- Keeping the dark-theme brand color, so the primary button fails contrast in the theme most people actually use.
- Making the inset gray, which makes every input look disabled.
- Reusing dark shadow values, giving every card a heavy gray smudge instead of a lift.
- Forgetting color-scheme on a light island inside a dark app, so the native scrollbar and caret stay dark inside a white panel.
- A very slightly gray page is the highest-leverage decision in a light theme. It gives every white card free elevation and costs one token.
- Light mode needs more whitespace than dark mode to feel equally calm — bright surfaces read as louder, so the same density feels busier.
- Check your light theme on a cheap, uncalibrated laptop screen. Subtle grays that look elegant on a good monitor frequently disappear entirely.
- Print styles are light-theme styles with the chrome removed. If the light theme is solid, print is almost free.
- Light themes consume more power on OLED displays. On a mobile-first product, defaulting to dark is a measurable battery decision.
- Wide, soft shadows are more expensive to paint than tight ones because cost scales with blur². Light mode uses larger blurs, so avoid putting them on dozens of list rows.
- Do not animate the theme transition. A crossfade of every element on the page is one of the most expensive things a browser can be asked to do.
