# Dark Theme

The default theme. Depth comes from surfaces getting lighter, not from shadows getting bigger — and it is emphatically not an inversion of the light theme.

## Parts

- **Canvas** (#1E1E39): Not #000. Pure black causes halation with light text and removes the ability to render anything darker than the page.
- **Surface step** (≈4–6% lightness per level): Below 3% the levels are indistinguishable; above 8% the top surface starts reading as a different color rather than a higher one.
- **Field** (#383838 — above every surface, the overlay included): Controls go UP, past every container including the overlay. Material 3 puts a filled field on the lightest container in the ramp: a thing you can act on is a surface standing on the page, not a hole cut into it. An input inside a dialog is where systems get this wrong.
- **Inset** (#181818 — darker than surface): Only for wells nobody clicks: code blocks, meter tracks, media areas. It used to back inputs too, which is what made fields read as switched off, and table headers, which are level 2 elevation and belong on the raised surface.
- **Border** (white at 6–19% alpha): Alpha, so it composes over any surface. A solid gray border only matches one background and looks wrong on the other three.
- **Foreground ceiling** (#E5E4E3, not #FFFFFF): 14.8:1 rather than 21:1. Well past AAA, and specifically below the point where light text starts to bloom against a dark field.

## Do

- **Lighten to elevate.** Surface lightness is the primary depth channel in dark mode. It survives grayscale, high-contrast mode and a phone in sunlight; a shadow on near-black does none of those.
- **Use alpha for overlays and borders.** A 6% white border composes correctly over the canvas, a card, a menu and a colored banner. A solid gray border is correct on exactly one of them.
- **Set color-scheme.** It tells the browser to render native scrollbars, the text caret, form controls and autofill backgrounds in dark. Without it you get white scrollbars and a blinding autofill.
- **Dim images and illustrations slightly.** A photograph at full brightness against a dark UI is a light source. A small brightness reduction on non-critical imagery keeps the page comfortable without altering content.

## Don’t

- **Do not invert the light theme.** Inversion produces mid-grays with no meaningful lightness steps, a brand color that vibrates, and shadows that are invisible. Dark mode is a separate design, not a filter.
- **Do not use pure black or pure white.** Maximum contrast causes halation, and #000 leaves nowhere to go for anything that needs to be darker than the page — like an inset input.
- **Do not reuse light-theme shadows.** A soft gray shadow on a dark surface fogs the edge instead of defining it. Dark shadows are darker, tighter, and always paired with a hairline border.
- **Do not keep light-theme saturation.** High-chroma colors on dark backgrounds vibrate — the eye cannot focus both planes at once. Lighten the value and pull a little chroma out of it.

## Accessibility

- Dark themes need contrast checked independently — a pair that passes on white frequently fails on near-black and vice versa.
- Our primary text is 15.0:1, body 9.4:1 and captions 8.2:1 against the canvas. All comfortably above AA, all deliberately below 21:1. Captions are certified against --ds-field-hover, where they read 4.7:1 — the lightest ground in the system, and the one that decides whether they pass.
- Alpha borders and tints must be composited against their actual surface before measuring. A 6% white border over the canvas and the same border over an overlay are different colors.
- Key ⌘K → theme: The command palette exposes the theme switch, because a keyboard user should not have to hunt for it.
- `color-scheme: dark` on :root: Native scrollbars, caret, form controls, autofill and the browser UI all follow it.
- `prefers-color-scheme` on Media query: The initial default only. An explicit user choice must always win and must persist.
- `forced-colors` on Media query: High Contrast Mode replaces the palette entirely. Test that layout and semantics survive without any of your colors.
- Focus: The focus ring uses #8584DD in dark and is drawn with a 2px offset, which is what makes it legal: against the page it reads 5.8:1, while against the accent fill it would only be 1.5:1. A ring that hugs a filled button is measuring itself against the wrong thing.
- Theme has no effect on assistive technology. Never use it as a signal — a "dark banner means danger" convention is invisible to a screen reader and to a light-theme user.
- Touch: Dark interfaces are typically used in low light, where pupils are dilated and glare is worse. Keep large bright surfaces to a minimum and avoid full-white modals.

## Notes

- Forgetting color-scheme, then getting white scrollbars, a white autofill background and a light date picker in an otherwise dark app.
- Reusing light-theme shadow values, which look like gray fog on a dark surface.
- Making the input the same color as its card, so the field boundary disappears entirely.
- Leaving one hard-coded #FFFFFF in a component. It is invisible in the light theme and glaring in the dark one.
- Design dark first if the product is developer-facing. Building light second exposes every place where surface lightness was doing structural work.
- Put the theme attribute on <html> and set it from an inline script in <head>. Setting it in a React effect guarantees a visible flash on every load.
- Test on an OLED phone at minimum brightness. Ramps that look smooth on a calibrated monitor often band badly there.
- Keep code blocks and inputs darker than their container. Inverting that relationship makes an input look like a button and confuses people before they can say why.
- Switching a data attribute on :root invalidates style for the whole document, which is one full style recalculation — imperceptible for a deliberate theme switch, far too expensive to animate.
- Do not transition colors on a theme switch. A 300ms crossfade of every element on the page is one of the most expensive things a web app can do.
- OLED screens use meaningfully less power on dark pixels. For a mobile-first product that matters more than most performance work.
