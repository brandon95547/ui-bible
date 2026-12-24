# Divider

A hairline that separates — and the far more common case where spacing already did the job and a line is just noise.

Also called: Separator, Rule, HR.

## Sizes

| Size | Height | Gap | Use |
| --- | --- | --- | --- |
| Horizontal | 1px | 20px above, 16px below | Between sections of equal weight. The asymmetry is not optional. |
| Vertical | 16–20px | 8px inline | In a toolbar or a metadata row. Always shorter than the row it sits in. |
| Inset | — | Aligned to content | In a list with leading content, starting at the text rather than the container edge. |
| Labeled | 1px | 12px either side of the label | The line breaks around the label, never runs behind it. |
| Card footer | — | 0 — the padding provides it | Full-bleed to the card edge, with the footer’s own padding doing the spacing. |

## Parts

- **Thickness** (1px, never more): A 2px divider is a border, and a border implies a container. One pixel is enough at every density — the contrast does the work, not the weight.
- **Color** (--ds-border-subtle): The lightest border token. A divider drawn in the default border color competes with the edges of the components around it.
- **Margin above** (20px): More than below. The eye reads a rule as belonging to the content beneath it, so equal margins make it float between two blocks belonging to neither.
- **Margin below** (16px): The asymmetry is the whole rule. Roughly a 5:4 ratio is enough to feel deliberate without looking like a mistake.
- **Label** (13px, muted, centered): The line breaks around the label rather than running behind it. A label sitting on top of an unbroken rule reads as struck through.
- **Inset** (Aligned to the content): In a list with leading avatars the rule starts at the text, so it separates the rows rather than cutting the whole panel in half.
- **Vertical height** (Shorter than its row): 16–20px in a 44px toolbar. A full-height vertical rule reads as a container edge and the toolbar looks like two panels.

## Do

- **Increase the gap before adding a line.** Proximity groups without adding anything to look at. If more space makes the grouping clear, the divider was never needed.
- **Give it more space above than below.** The eye reads a rule as belonging to the content beneath it. Equal margins make it float between two blocks, belonging to neither.
- **Hide it from assistive tech when it is decorative.** Most dividers convey nothing that spacing does not. Announcing "separator" a dozen times down a page is noise.
- **Keep vertical dividers shorter than the row.** A full-height rule reads as a container edge, and a toolbar with one looks like two panels pushed together.

## Don’t

- **Do not add one under a heading.** The heading is already the boundary. The line duplicates it, and the pair reads as a document from 2004.
- **Do not divide items that already have edges.** Two card borders plus a divider is three lines in the same 20px. The gap between the cards is the separation.
- **Do not use one thicker than 1px.** At 2px it is a border, and a border implies a container the user then looks for. If it needs emphasis, use space instead.
- **Do not stack dividers with padding.** A rule at the bottom of a padded section and another at the top of the next produces a double line with a gap — the classic sign of two components not talking to each other.

## Accessibility

- A decorative divider has no contrast requirement — it is aria-hidden and carries nothing.
- A divider that is the only grouping signal is meaningful non-text content and owes 3:1 under 1.4.11.
- In forced-colors mode, a divider drawn as a background disappears. Use a border or set forced-color-adjust so the boundary survives.
- A labeled divider’s text is content and owes 4.5:1.
- Key —: A divider is never focusable and never interactive.
- Key Tab: Passes straight over it. A separator with a tabindex is always a bug.
- `aria-hidden="true"` on A decorative divider: The default. Most dividers convey nothing that spacing does not already convey.
- `role="separator"` on A grouping divider: Only where the line is the sole grouping signal — between menu groups, for example.
- `aria-orientation="vertical"` on A vertical separator: Horizontal is the default and does not need stating.
- `<hr>` on A thematic break in prose: The native element already has role="separator". Reach for it before a styled div.
- Focus: A divider is never in the focus order. If it needs to be — as a resize handle, for instance — it is a different component with role="separator", tabindex and aria-valuenow, not a divider with extra behavior.
- A decorative divider should be silent. Twelve "separator" announcements down a settings page is noise that obscures the content.
- Where a divider genuinely groups, the group should also carry a label — role="group" with aria-label conveys far more than a bare separator.
- A labeled divider announces its label. "or" between two sign-in options is meaningful and should be heard.
- Touch: Dividers are not targets and need no touch consideration of their own — but they do compete for vertical space. On a phone, prefer spacing: a settings page with eight rules is eight pixels of ink and eight interruptions in a column that is already narrow.

## Notes

- Reaching for a divider when the real fix was more spacing.
- Equal margins above and below, so the rule belongs to neither block.
- A rule under every heading, duplicating a boundary the heading already made.
- Full-height vertical dividers, which read as container edges.
- role="separator" on decorative dividers, producing a dozen pointless announcements.
- A 2px divider, which is a border and implies a container.
- Background-drawn rules that vanish in forced-colors mode.
- A divider between items that already have their own borders.
- Count the dividers on a screen. More than three or four usually means the layout is relying on lines where it should be relying on space.
- In a list, put the divider on the item rather than between items — a first-child or last-child rule is easier to reason about than a separate element per gap.
- Full-bleed dividers in a card should extend to the card edge, ignoring its padding. A rule that stops short of the border looks like a rendering error.
- For metadata rows, a vertical divider reads more cleanly than a bullet, which users mistake for list content.
- Do not animate a divider. It is a boundary, not an event, and a line that fades in draws attention it does not deserve.
- Prefer a border or a pseudo-element over an extra DOM node in long lists. A thousand-row list with a divider element per row is a thousand nodes for a thousand pixels.
- Use a single background-image with a linear-gradient for repeated dividers in a virtualized list rather than an element per gap.
- A 1px background can render at 0.5px or 1.5px on fractional device pixel ratios. Use a border where crispness matters, or accept the softness — it is usually invisible.
