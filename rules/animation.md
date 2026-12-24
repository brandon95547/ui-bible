# Animation

Six named patterns built from the motion tokens. If an animation in the product is not one of these, it needs a reason.

## Sizes

| Size | Height | Gap | Use |
| --- | --- | --- | --- |
| Fade | 160ms | — | Content replacing content. No movement, so it is always reduced-motion safe. |
| Scale in | 180ms | — | Popovers, menus, tooltips. Origin must match the trigger. |
| Slide up | 220ms | 8px travel | Toasts, inline additions, arriving rows. |
| Edge slide | 260–320ms | 100% travel | Drawers and sheets. |
| Collapse | 220ms | — | Accordions, expanding table rows, disclosure panels. |
| Attention | 320ms | — | One pulse on an externally-changed value. Never loops. |
| Stagger delay | 20–30ms | — | Per item, capped at about eight items. |

## Parts

- **Fade** (opacity 160ms standard): Content replacing content in the same position. The cheapest transition and the safest under reduced motion.
- **Scale in** (opacity + scale 0.96→1, 180ms emphasized): Anchored surfaces: popovers, menus, tooltips. Set transform-origin to the trigger corner.
- **Slide up** (translateY 8px→0 + fade, 220ms emphasized): Toasts and content arriving from below. The 8px is enough to read as direction without being a journey.
- **Edge slide** (translate 100%→0, 260–320ms emphasized): Drawers and bottom sheets. Always from the edge they are anchored to.
- **Collapse** (grid-template-rows 0fr→1fr, 220ms standard): Accordions and expanding rows. Animates to auto height with no JavaScript measurement.
- **Attention** (scale 1→1.04→1, 320ms spring): A value the user did not change just changed. Once, never looping.

## Do

- **Animate collapse with grid-template-rows.** From 0fr to 1fr animates to intrinsic height with no measurement, no JavaScript, and no jump at the end. It replaced every max-height hack overnight.
- **Mirror the exit, slightly faster.** Entering is an introduction and can afford to settle. Leaving should feel decisive — about 75% of the enter duration is the ratio that reads as intentional.
- **Cap the stagger at about eight items.** Beyond eight the tail is arriving long after the user has started reading the head. Animate the first eight and let the rest appear instantly.
- **Keep fades under reduced motion.** Opacity does not trigger vestibular symptoms. Removing all animation makes the interface feel broken; removing translation and scale is what the setting is actually asking for.

## Don’t

- **Do not loop an attention animation.** A pulse that never stops is impossible to ignore and impossible to dismiss. It stops being information and becomes an irritant within about four seconds.
- **Do not animate list re-renders during filtering.** Every keystroke restarts every item animation. The list strobes, and the user cannot read the results they are actively narrowing down.
- **Do not scale from the center for anchored surfaces.** A menu that grows from its own center appears out of nowhere. The user loses the link back to the control they just pressed.
- **Do not animate an element into a loading state.** The skeleton slides in, then the data arrives and fades in on top. The user watches two animations to see one piece of content.

## Accessibility

- A shimmer must not exceed a 3:1 luminance swing, or it reads as a flash for photosensitive users.
- Never animate a color through a state that fails contrast, even briefly — text is readable at both ends and unreadable in the middle.
- Key Esc: Cancels an in-progress enter animation and dismisses immediately.
- Key Tab: Focus lands on the destination at 0ms, regardless of how long the animation takes.
- `prefers-reduced-motion` on Every pattern: Translate and scale become a fade. Loops stop. Parallax and auto-advancing carousels are disabled entirely.
- `aria-live="polite"` on Animated arrivals: A row that slides in must also be announced; screen-reader users get none of the motion.
- `animation-play-state` on Loops over 5s: WCAG 2.2.2 requires a pause mechanism for anything that moves for more than five seconds.
- Focus: Never delay focus for an animation. The dialog is focusable the moment it is in the DOM; the animation is decoration running alongside.
- Animation is invisible to assistive tech. If the animation is the only signal that something arrived, nothing arrived.
- Do not stagger DOM insertion to create a stagger effect — use animation-delay, so all content is announced at once.
- Touch: Touch has no hover, so press feedback must be immediate. Keep any touch-triggered animation at or under 100ms before the visual state changes.

## Notes

- Unmounting an element before its exit animation runs, so it vanishes instantly and the animation is dead code.
- Using animation-fill-mode: forwards on an enter animation and then wondering why the element ignores later style changes.
- Animating a skeleton and its replacement content, so the user watches two transitions for one piece of data.
- Forgetting that animation restarts on re-render if the key changes — which is why a filtered list strobes.
- Prototype animations at half speed. Anything that looks wrong at 0.5× is wrong at 1× too — you simply cannot see it yet.
- The View Transitions API handles cross-page continuity with far less code than a hand-rolled FLIP implementation. Feature-detect it and fall back to an instant swap.
- For exit animations, keep the node mounted for exactly the exit duration. A mismatch of even 40ms produces a visible flicker.
- Reuse animation names across components. Six names that everyone recognizes beat sixty bespoke keyframes nobody can audit.
- CSS animations on transform and opacity run on the compositor and survive a busy main thread. A requestAnimationFrame loop does not.
- animation-delay is free; a setTimeout per item is not. Stagger in CSS.
- A shimmer on 50 skeleton elements is 50 simultaneous background-position animations. Animate one overlay across the group instead.
- content-visibility: auto on offscreen list items stops their animations from being composited at all.
