# Icons

One family, one stroke weight, six sizes. An icon is a mnemonic for something the user already knows — it is not a substitute for telling them.

Also called: Icon, Glyph, Pictogram.

## Sizes

| Size | Icon | Gap | Use |
| --- | --- | --- | --- |
| 13px | 13px | 6px | Inside 28px controls and badges. The floor — below this, strokes disappear. |
| 14px | 14px | 6px | Inside 32px controls, table cells, chips. |
| 16px | 16px | 8px | The default. 36px buttons, navigation rows, input adornments. |
| 18px | 18px | 8px | 44px buttons, section headers, list leading icons. |
| 22px | 22px | 12px | Floating action buttons, prominent affordances. |
| 32px+ | 32–48px | 16px | Empty states and feature cards. Never inside a control. |

## Parts

- **Canvas** (24 × 24): Fixed viewBox regardless of rendered size. Scaling the viewBox instead of the render size is what makes stroke weights drift between icons.
- **Live area** (20 × 20): 2px of padding on every side so a circle and a square read as the same visual weight. Without it, full-bleed glyphs look larger than inset ones.
- **Stroke weight** (1.75px at 24px): Scales with the icon, so a 16px icon renders at ~1.17px. Fixing the stroke in absolute pixels makes small icons look heavy and large ones look spindly.
- **Corner radius** (2px, round caps): Matches the softness of our UI radius scale. Sharp caps in a rounded interface look borrowed from another product.
- **Optical center** (≈1px right of true center): Asymmetric glyphs — play triangles, send arrows — need nudging. Mathematical centering makes them look like they are drifting left.

## Do

- **Pair an icon with a label unless the glyph is universal.** Close, search, add, more and back are learned. Everything else is a guess, and a wrong guess on a destructive action is expensive.
- **Mute decorative icons and brighten interactive ones.** Color separates "this is a signpost" from "this is a button". An icon at full foreground contrast reads as pressable whether it is or not.
- **Keep one icon meaning one thing.** If the pencil means "edit" on one screen and "annotate" on another, the user has to check every time. A one-to-one mapping is what makes the vocabulary work.
- **Import icons by name.** A namespace import of an icon library defeats tree-shaking and adds several hundred kilobytes of unused SVG to the entry bundle. This is the single most common bundle mistake in React apps.

## Don’t

- **Do not mix icon families.** Different stroke weights and corner treatments sitting side by side read as a bug. Users cannot name it, but they perceive the product as less carefully made.
- **Do not rely on a tooltip to explain an icon.** Tooltips need hover, and hover does not exist on touch. On a phone an unlabeled ambiguous icon has no way at all to explain itself.
- **Do not scale a small icon up.** A 16px glyph rendered at 40px has a stroke that is proportionally too thin and detail that was optimized away. Use the size the family provides.
- **Do not put an icon on every menu item.** When everything has an icon, the icons stop distinguishing anything and the column of glyphs becomes noise. Within a group, give every item an icon or none of them: some with and some without leaves a ragged edge.

## Accessibility

- A meaningful icon must reach 3:1 against its background — it counts as a non-text graphic under WCAG 1.4.11.
- Purely decorative icons are exempt, but if you cannot say confidently that removing it loses no information, it is not decorative.
- Thin strokes at small sizes effectively reduce contrast. At 13px, use --ds-fg-secondary rather than --ds-fg-muted.
- Key Tab: Reaches icon buttons in DOM order. A decorative icon is never focusable.
- Key Enter / Space: Activates an icon button exactly like any other button.
- `aria-hidden="true"` on Decorative icons: Any icon beside a text label. Without it, screen readers may announce a filename or an unhelpful title.
- `aria-label` on Icon-only buttons: Required. The button has no other accessible name and announces as "button".
- `role="img" + aria-label` on A standalone meaningful icon: For a status glyph that is not inside a control but does carry information.
- `focusable="false"` on <svg>: Internet Explorer legacy, still worth setting — some tooling makes inline SVG focusable by default.
- Focus: Icon buttons take the standard focus ring. Because they are square and small, the 2px offset matters more than usual — a flush ring on a 32px square is hard to see.
- The visible label and the accessible name must match. Voice-control users say what they see, so an aria-label of "Remove item" on a button labeled "Delete" is unusable for them.
- Never use an emoji as a UI icon. Screen readers read the full Unicode name, which is verbose and often absurd in context.
- Icon fonts are announced as random characters when the font fails to load. Use SVG.
- Touch: A 16px icon inside a 36px button still needs a 44px pointer target. Our IconButton pads the hit area on coarse pointers without changing the visual size.

## Notes

- Forgetting aria-hidden on a decorative icon, so a screen reader announces it before every label.
- Using the same glyph for "remove from list" and "delete permanently". One is reversible; the user cannot tell which.
- Setting stroke-width in absolute pixels, so 13px icons look heavy and 32px icons look weak.
- Letting an icon shrink in a flex container because flex-shrink was not set to 0 — the glyph squashes and the whole row looks broken.
- Keep a single file that maps every icon in the product to its one meaning. It is the cheapest way to stop the pencil from becoming three different actions.
- When you need a glyph the family lacks, draw it on the same 24px grid at the same stroke rather than importing a second library for one icon.
- Icons in a vertical list should share a fixed-width column, so the labels align even when the glyphs have different widths.
- For directional icons, mirror them in RTL locales — but never mirror a clock, a play button, or anything containing text.
- Inline SVG components are tree-shakeable and themeable with currentColor. An SVG sprite is smaller for very large sets but loses per-icon code splitting.
- Icon fonts should not be used at all: they block rendering, break in high-contrast mode, and announce as garbage characters if the font fails.
- A component library that imports every icon at the top level ships all of them. Verify with a bundle analyzer — this mistake is invisible in development.
- For a list of 500 rows each with three icons, render the SVG once with <use> references rather than 1,500 inline SVG nodes.
