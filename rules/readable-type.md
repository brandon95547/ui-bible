# Readable Type

The smallest size a thing is allowed to be, and what may change when the screen does. Sixteen for body and inputs, fifteen for navigation, thirteen as the floor — at every width.

Also called: Minimum Font Size, Legibility.

## Sizes

| Size | Height | Type | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- |
| Body | 16px | 400 weight | 68ch | n/a | Prose and every input. The size the product is read at. |
| UI | 15px | 400 weight | 40ch | 44px row on coarse pointers | Navigation, menus, list rows, tabs. |
| Supporting | 14px | 400 weight | 72ch | — | Help text and table cells. Never the only copy explaining a control. |
| Caption | 13px | 400 weight | 60ch | — | Timestamps, counts, hints. The floor. |
| Below 13px | — | — | — | — | Not a size. If something only fits at 11px, cut the string or widen the container. |

## Parts

- **Navigation text** (15px / 21px / 400): Read from the corner of the eye by someone deciding where to go next, not by someone already looking at it. One step under body, and never under 15px.
- **Row height** (32px): The line box is 21px; the remaining 11px is what stops a list of destinations reading as a wall. On touch the target grows to 44px without the text changing.
- **Body** (16px / 24px): The default for prose and for every input. Below 16px an input also makes iOS Safari zoom the page on focus, which leaves the reader scrolled sideways.
- **Measure** (46ch): In ch, so it is still a measure after a size change or a zoom. This is the value that narrows on a phone — the size is not.
- **Metadata** (13px): The floor, and the only size allowed to sit on it. If a caption has to go smaller to fit, the caption is too long or the card is too small.

## Do

- **Hold every reading size across every breakpoint.** A phone is further from the eye, in worse light, more often in motion. Shrinking type there inverts the need. Narrow the measure, drop a column, show less — the sizes do not move.
- **Set inputs at 16px.** Two reasons that happen to agree: a value being typed or checked is read carefully, and any font size under 16px makes iOS Safari zoom the page when the field takes focus — which leaves the reader scrolled sideways in a form they were halfway through.
- **Reserve clamp() for display type.** A 72px hero genuinely cannot stay 72px at 390px — that is two words a line. Everything at h3 and below already fits at every width, so scaling it can only make it smaller than it was designed to be.
- **Give the size somewhere to sit.** Raising a label from 13px to 15px inside a 24px row buys nothing: the line box is 21px and the row now reads as packed. Readability is the size and the space around it, and the second half is the one that gets forgotten.
- **Let the layout change when text grows.** At 200%, stack what sat side by side, let rows and buttons grow taller, and use fewer columns. Larger letters in fixed boxes are just clipped letters.
- **Keep fluid type within 2.5 times.** A clamp() needs a rem part, and a maximum no more than 2.5 times its minimum, or zooming cannot double the text.

## Don’t

- **Do not shrink text at a mobile breakpoint.** It is the most common readability defect in shipped products, and it is invisible in review because reviews happen on desktops. The line that does it is usually one media query written to stop a heading wrapping.
- **Do not put required information below 13px.** A chart legend, a required-field marker, a price qualifier. If the reader needs it to act correctly, it is not metadata — and 11px is the size at which a meaningful share of readers stop being able to resolve it at arm’s length.
- **Do not size text in px.** It overrides the reader’s own browser setting — the one they changed because the default was too small for them. rem answers that setting; px silently discards it, and nobody testing at 100% will ever see the difference.
- **Do not buy density out of the type size.** Density is bought with layout — fewer columns, tighter rows, less on screen. Buying it from the font size charges the whole cost to whoever has the weakest eyes, and saves about two lines.

## Accessibility

- Small text needs more contrast, not less. 13px metadata on --ds-fg-muted is verified at 4.6:1 on --ds-surface; the same color one step smaller has no verification and no excuse.
- The "large text" exception (24px regular, 18.66px bold, 3:1) exists for headings. Designing ordinary UI text down to it is using an exemption as a target.
- Never let a lighter weight stand in for a smaller size. 400 and 600 of one color measure identically, so weight cannot rescue text that is too small to resolve.
- Key ⌘ / Ctrl +: Browser zoom to 200%. The page must reflow without horizontal scrolling at 320px CSS width.
- Key Browser text size: Independent of zoom, and the setting rem answers. Set it to 20px and reload before shipping.
- `font-size` on Any text node: In rem. This is an accessibility property before it is a visual one.
- `line-height` on Any text block: Unitless, and at least 1.5 for body copy — WCAG 1.4.12 requires that it survive being overridden.
- `meta[name=viewport]` on The document: Never user-scalable=no, and never maximum-scale=1. Both disable pinch zoom, which is the only tool some readers have.
- Focus: Nothing here is focusable on its own, but everything here is what a focused control says. A focus ring around an 11px label is a ring around something the reader still cannot read.
- Text size is invisible to a screen reader and critical to everyone using magnification, which is a much larger group. Do not treat "it is announced correctly" as covering it.
- Never render text as an image to keep it small and sharp. It cannot be resized, selected, translated or read aloud.
- A 200% zoom is the assistive technology most people actually use, and it is built into every browser they already have.
- Touch: On a coarse pointer every row is at least 44px, and the text inside it does not change size to pay for that. A 15px label in a 44px row is the correct phone treatment; a 13px label in a 44px row is a big target for something you cannot read.

## Notes

- Shrinking type at a mobile breakpoint to keep a desktop layout intact. The layout was the thing that was supposed to change.
- Setting font-size in px, which overrides the reader’s browser setting — the most common accessibility defect in shipped design systems.
- Treating 13px as a general small size rather than as the floor for metadata. It is the last step, not a spare one.
- Using user-scalable=no in the viewport meta to stop iOS zooming a 14px input. Fix the input size; disabling pinch zoom takes the workaround away from the reader too.
- The quickest audit in the codebase: grep for font-size values under 0.8125rem, and for any font-size inside a max-width media query. Those two searches find almost every violation of this page.
- When a string only fits at 11px, the string is the problem. Shorten the label, widen the column, or wrap — three fixes that cost nothing, against one that costs a reader.
- Raising a size usually means raising the box around it too. A 15px label needs a 32px row; dropping it into a 24px row trades one readability problem for another.
- Test with the browser text size at 20px, not just at 200% zoom. They are different settings, and only one of them exposes px font sizes.
- In a native iPhone app, use the system text styles instead of this scale: body is 17 points, and nothing goes under 11.
- Larger type costs nothing to render. It costs layout — fewer rows above the fold — which is a design decision, not a performance one.
- Holding sizes constant across breakpoints removes a whole class of media queries, and with them the CSS that goes stale the next time the scale moves.
- clamp() is resolved by the browser at layout time with no JavaScript and no resize listener. Where it belongs it is free; the argument against it on body text is never performance.

## Sources

- [W3C: resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)
- [Apple: typography](https://developer.apple.com/design/human-interface-guidelines/typography)
