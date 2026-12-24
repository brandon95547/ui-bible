# Motion

Seven durations, five curves. Motion exists to explain what changed and where it went — never to prove that the team can animate.

## Sizes

| Size | Height | Use |
| --- | --- | --- |
| Micro | 75–120ms | State change on an element already under the pointer. Color, opacity, border. |
| Small | 160ms | Travel under ~20px, or a fade with no movement. Tooltips, icon rotation. |
| Medium | 220ms | Travel of 20–150px. Popovers, dropdowns, accordion panels. |
| Large | 320ms | Travel of 150–400px. Dialogs, drawers, bottom sheets. |
| Extra large | 480ms | Full-viewport travel. Page transitions, fullscreen dialogs. |
| Looping | 720ms – 1.6s | Spinners at 720ms, shimmer at 1.6s, indeterminate bars at 1.4s. |

## Parts

- **Duration** (220ms): The total time. Chosen from the distance traveled, not from taste. 1ms per 2px of movement is the working heuristic.
- **First control point** (0.2, 0): Low y value means the animation leaves the start position immediately. This is what makes an interface feel responsive rather than laggy.
- **Second control point** (0, 1): Pulled to the top-left, so the last 20% of the distance takes 40% of the time. The settle is what reads as "physical".
- **Animated property** (transform / opacity): Only these two are composited. Animating width, height, top or margin runs layout on every frame and drops below 60fps on a mid-range phone.
- **Reduced-motion fallback** (~1ms, not 0): Collapsed rather than removed, so transitionend still fires. Setting it to 0 breaks any state machine that waits for the event.

## Do

- **Animate only transform and opacity.** Both are handled by the compositor and never trigger layout or paint. Everything else runs on the main thread and competes with your JavaScript for frame budget.
- **Match the exit animation to the entrance.** A panel that grows out of a button should shrink back into it. Reversing the same transform is what makes the surface feel like one persistent object rather than two unrelated events.
- **Respect prefers-reduced-motion.** Vestibular disorders make large movement genuinely nauseating. Collapse durations to ~1ms rather than removing transitions, so any code awaiting transitionend still works.
- **Set the transform-origin to the trigger.** A menu that scales from its top-left corner appears to grow out of the button that opened it. The same animation from center reads as a surface that materialized out of nowhere.

## Don’t

- **Do not animate anything over 400ms that the user initiated.** The user pressed a button and is waiting. Past ~400ms the animation stops being an explanation and becomes a delay, and people start pressing again.
- **Do not animate layout properties.** height, width, top, left, margin and padding all force a layout recalculation of the subtree on every frame. On a mid-range phone this is the difference between 60fps and 22fps.
- **Do not use spring overshoot as a default.** An overshoot is a small surprise. One per flow is delightful; on every hover it reads as an interface that cannot sit still, and it makes precise pointing harder.
- **Do not animate content that is already late.** Data arrives after a 900ms request and then fades in over 300ms. The user has now waited 1.2 seconds. Late content should appear instantly — the wait was the animation.

## Accessibility

- Motion must not be the only way a state change is communicated. If a row slides in to indicate "new", it also needs a label or a color.
- Never flash anything more than three times per second. Beyond that it is a documented seizure trigger.
- Key Esc: Must interrupt an in-progress enter animation and dismiss immediately — never wait for the animation to finish.
- Key Tab: Focus must land on the destination even if the animation is still running; do not gate focus on animationend.
- `prefers-reduced-motion: reduce` on Global media query: Set by the OS. Roughly 5–10% of users have it on. Collapse durations, remove parallax and auto-play, keep opacity fades — they do not trigger vestibular symptoms.
- `aria-live` on Animated status changes: A screen-reader user gets none of the animation. Any meaning it carries must also be announced.
- `animation-play-state` on Looping decoration: Anything that loops for more than five seconds needs a mechanism to pause it — WCAG 2.2.2.
- Focus: Focus must never be trapped by an animation. If a dialog animates in over 320ms, focus moves at 0ms — the user should be able to type before the animation finishes.
- Screen readers announce DOM changes immediately, ignoring animation. Content that fades in over 300ms is announced at 0ms, so make sure the DOM state is correct from the start.
- Do not delay adding content to the DOM in order to sequence an animation; use CSS animation-delay instead.
- Touch: Touch interactions need faster feedback than pointer ones — there is no hover state to pre-signal the press. Keep touch feedback at or under 100ms.

## Notes

- Using transition: all. The browser watches every animatable property, and an unrelated class change causes an unexpected animation.
- Forgetting a transform-origin, so a scale-in appears to come from the center of the screen instead of from its trigger.
- Animating an element into view while its content is still loading. The user watches an empty box slide in and then fill.
- Setting reduced-motion durations to 0 instead of 0.01ms. transitionend never fires and any state machine waiting on it hangs forever.
- If you cannot articulate what an animation explains, delete it. "It looks nice" is not a reason that survives the fiftieth viewing.
- Test every animation at 4× CPU throttling in DevTools. Anything that stutters there stutters on a real mid-range Android.
- Stagger list items by 20–30ms, not 100ms. Ten items at 100ms is a full second before the last one lands.
- For accordions, animate grid-template-rows from 0fr to 1fr instead of height auto. It is a single property, it is animatable, and it needs no JavaScript measurement.
- Composited properties are transform, opacity and filter. Everything else touches layout or paint on the main thread.
- will-change promotes an element to its own GPU layer. Add it just before the animation and remove it after — leaving it on permanently consumes GPU memory for no benefit.
- The Web Animations API runs off the main thread for transform and opacity, which makes it a better choice than requestAnimationFrame loops for anything continuous.
- One 300ms animation on a 1200px-wide element costs less than fifty 300ms animations on 24px elements. Batch where you can.
