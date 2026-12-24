# Elevation

Six levels, each mapped to a z-index band and a purpose. In light themes elevation is a shadow; in dark themes it is a lighter surface — the token name hides the difference.

## Sizes

| Size | Height | Use |
| --- | --- | --- |
| Level 0 | z-0 | In-flow content. Table rows, list items, page sections. |
| Level 1 | z-1 | Controls at rest — buttons, switch knobs, kbd. |
| Level 2 | z-10 | Cards that respond to hover, sticky headers, table header rows. |
| Level 3 | z-50 | Popovers, dropdown menus, tooltips, floating action buttons. |
| Level 4 | z-65 – z-75 | Toasts, drawers, split-button menus, scrims. |
| Level 5 | z-75 – z-96 | Dialogs, bottom sheets, the command palette. |
| Inspector | z-200+ | Development overlays only. Never used by product UI. |

## Parts

- **Contact shadow** (small blur, negative spread): Tight and dark, directly under the element. This is what says "resting on" rather than "floating above". Without it, surfaces look like stickers.
- **Ambient shadow** (large blur, larger offset): Soft and wide. Communicates height. Growing this one alone is what makes an element seem to fly rather than lift.
- **Surface step** (--ds-surface → --ds-surface-raised): In dark mode this carries almost all of the perceived depth. Roughly 4–6% lightness per level is the range that reads as a step without looking like a different color.
- **Hairline border** (1px --ds-border-subtle): Defines the edge where the shadow is too soft to. Essential in dark mode, where a shadow against near-black is barely visible.
- **Z-index band** (e3 → z-50): Bound to the level, not chosen per component. This is the discipline that prevents z-index: 9999 from ever appearing in the codebase.

## Do

- **Bind z-index to the elevation level.** Six levels, six bands, no arguments. Anyone can work out where a new surface belongs without reading the rest of the codebase or inventing a bigger number.
- **Change surface color and shadow together.** Both channels carry depth, and which one dominates depends on the theme. Moving them in lockstep means the same component reads correctly in dark and light without a second design.
- **Move one level on hover, not three.** e1 → e2 reads as "this responds". e1 → e5 reads as an animation glitch. The size of the change should be proportional to the significance of the interaction.
- **Pair every modal elevation with a scrim.** The shadow says "above"; the scrim says "the thing underneath is not available". Users need both to understand that the page is paused rather than merely obscured.

## Don’t

- **Do not elevate everything.** If every card floats, none of them do. Elevation is a relative signal — it only means something when most of the page is flat.
- **Do not use a light-mode shadow in dark mode.** A soft gray shadow on a near-black surface fogs the edge instead of defining it. Dark shadows are tighter, darker, and paired with a hairline border.
- **Do not raise z-index to fix a stacking bug.** z-index: 9999 is a symptom of a missing portal or an ancestor with a transform. The fix is to render the surface at the body, not to outbid the last person who had this problem.
- **Do not use elevation for emphasis.** A raised element reads as temporary and dismissible. Making an important static section float tells the user it will disappear if they click elsewhere.

## Accessibility

- A shadow is not a boundary for contrast purposes. Every elevated surface also needs a 1px border or a surface-color difference that reaches 3:1 against what is behind it.
- In Windows High Contrast Mode shadows are removed entirely. If depth was carried only by shadow, the layering disappears — which is why the hairline border is mandatory.
- The scrim must be dark enough to make background text clearly inactive, and light enough that the user can still see the context. 72% in dark, 42% in light.
- Key Tab: Focus order must match visual stacking. A dialog at e5 traps focus; nothing behind it should be reachable.
- Key Esc: Dismisses the topmost elevated surface, one level at a time.
- `aria-modal="true"` on Dialogs and drawers at e5: Marks everything beneath as inert to assistive tech. Visual elevation alone conveys nothing to a screen reader.
- `inert` on Background content: The modern equivalent of aria-hidden plus a focus trap; removes the subtree from focus and from the accessibility tree.
- `role="tooltip" / "menu"` on e3 surfaces: Non-modal elevated surfaces need a role so their relationship to the trigger is expressed structurally.
- Focus: Elevated surfaces must receive focus when they open and return it to the trigger when they close. Elevation without focus management is a visual change with no accessibility meaning.
- Shadows are never announced. Stacking must be expressed through aria-modal, inert, and DOM order.
- A popover rendered in a portal is far from its trigger in the DOM — wire it with aria-controls and aria-expanded so the relationship survives.
- Touch: Elevated surfaces on touch need a larger dismissal area: the scrim itself should be tappable, and a bottom sheet should support drag-to-dismiss as well as a close control.

## Notes

- Elevating a surface without changing its background. In dark mode the shadow is nearly invisible, so the element appears completely flat.
- Rendering a popover inside a container that has a transform. The transform creates a containing block and position: fixed silently stops being fixed.
- Using the same elevation for a hover state and a dragging state, so users cannot tell whether they have picked something up.
- Putting a shadow on a full-width sticky bar. The shadow is only visible at the edges and reads as a rendering artifact.
- If you are unsure which level something needs, ask how the user dismisses it. Nothing to dismiss is e0–e2; click-outside is e3; Escape and a scrim is e4–e5.
- A sticky header only needs its shadow once content has scrolled under it. Toggle the class on an IntersectionObserver sentinel rather than showing it permanently.
- For drag and drop, jump the dragged item to e4 and drop the placeholder to e0. The gap between them is what makes the drag feel like lifting.
- Two shadows always beat one. A single large blur looks like a glow; the tight contact shadow is what sells contact with the surface below.
- box-shadow is painted on the CPU and repaints whenever the element moves. For anything animating position, prefer a pre-rendered shadow on a composited layer, or animate opacity between two stacked shadows.
- Large blur radii are expensive in proportion to blur², not to element size. An 80px blur on a full-screen dialog is one of the most costly paints in a typical app.
- backdrop-filter combined with a shadow forces two separate compositing passes. It is fine on one dialog and a real problem on fifty list rows.
- will-change: transform on a hover-elevating card promotes it to its own layer, but do not leave it on permanently — each layer costs GPU memory.
