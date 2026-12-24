# Radius

Seven steps and one nesting rule. Corner radius is a shape language: it tells the user what a thing is before they read it.

## Sizes

| Size | Radius | Use |
| --- | --- | --- |
| Extra small | 4px | Elements under 20px tall: checkboxes, tags, keyboard hints. |
| Small | 6px | Elements 24–28px tall, and anything nested inside an 8px parent. |
| Medium | 8px | Elements 32–40px tall. Every standard control. |
| Large | 12px | Elements 44px+ tall, and floating surfaces under ~320px wide. |
| Extra large | 16px | Content containers of any size. |
| 2XL | 20px | Modal surfaces 400px+ wide. |
| 3XL | 28px | Edge-anchored sheets. Applied to two corners only. |
| Full | 9999px | Any element whose height defines its shape: pills, dots, avatars. |

## Parts

- **Outermost** (20px · --radius-2xl): Dialog level. The largest radius that still reads as a rectangle rather than a lozenge at typical dialog widths.
- **First child** (16px = 20 − 4): With 4px of padding the curves stay parallel. Any larger and the child’s corner starts crowding the parent’s.
- **Second child** (8px = 16 − 8): Padding here is 12px, so strictly the child could be 4px. 8px is within tolerance — the rule is a floor, not a formula to two decimal places.
- **Innermost** (4px · --radius-xs): The floor of the scale. Below 4px a corner reads as square, so there is no reason to have a 2px step.
- **Border alignment** (1px inside the radius): Borders are drawn inside the radius, so a bordered element’s visible corner is 1px tighter than its declared radius. Ignore it below 12px; compensate above.

## Do

- **Shrink the radius as you nest.** Concentric curves need to stay parallel. Subtracting the padding from the parent radius is the formula, and it works at every scale.
- **Round only the corners that are not touching an edge.** A radius against the viewport edge produces a sliver of background behind it, which reads as a bug rather than a design choice.
- **Use overflow-hidden when content meets a rounded edge.** An image or a table inside a rounded card will paint over the corner unless the container clips it. This is the most common radius bug in production.
- **Keep one radius per category across the whole product.** Every button at 8px and every card at 16px is what makes the shape language legible. Two buttons with different radii on one screen destroys the signal completely.

## Don’t

- **Do not match inner and outer radius.** The two curves converge at the corner and the padding visually collapses to nothing. It is the tell-tale sign of a layout assembled without a shape rule.
- **Do not fully round a button.** Pill shapes belong to badges and chips. A fully rounded button reads as a tag, and users hesitate before clicking things they have categorized as labels.
- **Do not use a radius larger than half the height.** Past 50% of the shorter dimension the corners merge and you get an accidental pill. A 32px-tall element cannot have a 20px radius and still look rectangular.
- **Do not mix radii within one component.** A card with a 16px top and an 8px bottom looks like two components glued together. Asymmetric radius is reserved for edge anchoring, where it carries meaning.

## Accessibility

- Radius does not affect contrast, but it does affect how much of a border is visible. At 28px, roughly 12% of the perimeter is curve — a low-contrast border becomes harder to trace.
- A focus ring follows the element’s radius. On a fully rounded element the ring is a circle, which needs 3:1 against both the element and the page just like any other.
- Key Tab: Focus rings inherit border-radius automatically via outline, so no per-shape work is needed.
- `forced-colors: active` on All surfaces: High Contrast Mode keeps the radius but replaces colors. Shape becomes the primary categorical signal, which is an argument for keeping the language consistent.
- Focus: outline follows border-radius in every modern browser, which is one more reason to use outline for focus rather than a box-shadow ring.
- Radius is purely visual and is never announced. It must never be the only way a category is communicated.
- Touch: A large radius reduces the effective corner hit area slightly, because the corners are outside the shape. It is negligible below 20px; on a 28px sheet handle, keep interactive targets away from the corners.

## Notes

- Forgetting overflow-hidden on a card with a full-bleed image. The image squares off the corners and nobody notices until a screenshot goes into a deck.
- Applying a radius to a full-width mobile banner. On a 360px screen the curve is visible against the edge and looks like a rendering artifact.
- Setting a radius on a <table>. The cells ignore it; you must round the wrapper and clip.
- Using rounded-full on a variable-height element. The moment the content wraps to two lines the radius follows the height and the shape changes.
- When in doubt between two steps, take the smaller one. Under-rounding reads as restrained; over-rounding reads as a toy.
- A border is drawn inside the radius, so a bordered element looks marginally tighter than an unbordered one at the same value. Above 16px, bump the bordered version by 1px if they sit side by side.
- Radius and elevation should move together. A surface that floats higher usually wants a slightly larger radius — compare our 12px popover with our 20px dialog.
- For images inside cards, prefer overflow-hidden on the card to setting a radius on the image. One rule instead of one per child, and it survives content changes.
- border-radius on a scrolling container forces the browser to clip on every frame. On long lists, round the wrapper rather than the scroll area itself.
- A rounded element with a shadow and a backdrop-filter is three separate compositing steps. That combination is fine on a dialog and expensive on 200 table rows.
- Avoid animating border-radius; it triggers a repaint of the whole element. Cross-fade two elements or animate a transform instead.
