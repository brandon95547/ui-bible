# Backdrop

The scrim beneath every overlay. Opacity, blur, click-through, scroll locking, and what happens when two overlays collide.

Also called: Scrim, Overlay, Dim Layer.

## Sizes

| Size | Height | Min width | Use |
| --- | --- | --- | --- |
| Coverage | 100dvh | 100vw | Fixed to the viewport, dvh so a mobile URL bar collapsing does not reveal a strip. |
| Dark opacity | 72% | — | Enough that a dark page reads as paused rather than merely tinted. |
| Light opacity | 42% | — | A white page needs far less. The same value as dark looks like a rendering fault. |
| Blur | 2px | — | Optional. Buys separation without extra dimming, at a real compositing cost. |
| Fade | 180ms | — | Slightly slower than the overlay it sits behind. |

## Parts

- **Coverage** (position: fixed; inset: 0): The whole viewport, including under a fixed header. A scrim that stops at the header leaves an interactive strip the user can still reach.
- **Opacity** (72% dark, 42% light): Theme-dependent, not a constant. A white page reads as inactive at far less dimming than a dark one.
- **Blur** (2px, optional): Separate from opacity. A little blur buys the same separation with less dimming, so the context stays readable.
- **Z-index** (One below its overlay): The pair moves together. A scrim and an overlay in different stacking contexts is how you get a dialog behind its own backdrop.
- **Entrance** (Fade, 180ms): Slightly slower than the overlay’s own entrance, so the dimming reads as settling behind rather than arriving with it.
- **Click target** (The whole layer): Dismisses by default. Suppress it only where dismissal would lose work — and then the user needs another obvious way out.
- **Inert background** (Not visual at all): The scrim dims; inert is what actually removes the page from the tab order. Without it the modal is one Tab press from being escaped invisibly.

## Do

- **Make the page behind inert.** The scrim is visual only. Without inert or aria-hidden, a keyboard user tabs straight into the dimmed page and cannot tell where they are.
- **Compensate for the scrollbar when locking scroll.** Setting overflow: hidden removes the scrollbar and the page jumps sideways by its width. Pad the body by exactly that amount.
- **Use different opacity per theme.** A white page reads as inactive at 42%; a dark one needs 72%. One constant leaves whichever theme you did not test looking wrong.
- **Keep the scrim and its overlay in one stacking context.** Split across two, and a z-index anywhere else in the app can slide between them — producing a dialog rendered behind its own backdrop.

## Don’t

- **Do not dim past about 80%.** The page behind is the context that told the user what they are confirming. Erase it and the dialog is a question with no subject.
- **Do not stack two scrims.** A dialog opened from a drawer double-dims the page to about 92%. Reuse one backdrop, or accept that the lower overlay is now unreadable.
- **Do not stop short of the viewport edges.** A scrim that misses a fixed header leaves an interactive strip above a supposedly modal surface, and users find it immediately.
- **Do not animate the blur.** backdrop-filter is expensive to composite, and animating it drops frames on exactly the mid-range devices where the dialog needs to feel instant.

## Accessibility

- The scrim itself has no contrast requirement — it is decoration. What matters is that the overlay above it still reaches its own ratios, which a very dark scrim can quietly help with and a very light one cannot.
- Text remaining visible through the scrim is not required to meet contrast, because it is explicitly unavailable. It must not look available either.
- In forced-colors mode the scrim is typically removed entirely, so the overlay must be distinguishable by its border alone.
- Key Esc: Dismisses, matching an outside click. If clicking away closes it, Escape must too.
- Key Tab: Cycles within the overlay only. The scrim is never focusable and the background is inert.
- Key Click: On the scrim, dismisses. Suppress only where work would be lost, and then provide an obvious alternative.
- `aria-hidden="true"` on The scrim element: It is pure decoration and must never be announced.
- `inert` on The application root: The real mechanism. Removes the background from the tab order and the accessibility tree in one attribute.
- `aria-hidden="true"` on The application root: The fallback where inert is unsupported. It hides from screen readers but does not remove tab stops — you still need a focus trap.
- `aria-modal="true"` on The overlay: On the dialog, not the scrim. It tells assistive tech the background is unavailable.
- Focus: The scrim is never focusable. Focus moves into the overlay on open and returns to the trigger on close. The background being inert is what makes the focus trap reliable — a trap implemented purely in JavaScript will eventually be escaped by a browser-specific tab order.
- A scrim should be entirely silent. If a screen reader announces anything about it, it has a role or a label it should not have.
- The background must be genuinely removed, not merely dimmed. A user who can still arrow into the page behind has no way to know the dialog is open.
- Restore the background when the overlay closes, including on an error path. A page left permanently inert is unusable and looks like a crash.
- Touch: Use 100dvh rather than 100vh, or a collapsing mobile URL bar reveals an undimmed strip at the bottom. Scroll locking on iOS needs position: fixed with the scroll offset restored on close — overflow: hidden alone does not hold. Backdrop blur is expensive on mid-range phones; measure before shipping it as a default.

## Notes

- Relying on the scrim for accessibility, leaving the background reachable by Tab.
- Scroll lock with no scrollbar compensation, so the page jumps sideways on open.
- One opacity for both themes, leaving the light theme looking untouched.
- Two stacked scrims when a dialog opens from a drawer.
- 100vh instead of 100dvh, leaving an undimmed strip on mobile.
- The scrim and overlay in different stacking contexts, producing a dialog behind its own backdrop.
- Animating backdrop-filter, dropping frames on the devices that can least afford it.
- Leaving the background inert after an error closes the overlay.
- Reuse one backdrop instance across every overlay in the app. Two stacked scrims is the most common way this component goes wrong.
- Fade the scrim slightly slower than the overlay it sits behind, so the dimming reads as settling rather than arriving.
- If clicking the scrim would lose unsaved work, do not silently suppress it — confirm instead. A dialog that ignores an outside click with no feedback reads as frozen.
- Match Escape to outside-click behavior exactly. If one dismisses, both must.
- Test with the page scrolled halfway down. Scroll-lock bugs are invisible at the top of the page and obvious anywhere else.
- backdrop-filter forces a new compositing layer over everything beneath it. On a complex page and a mid-range phone this is measurable, and it is why blur is opt-in here.
- Animate opacity only. Animating the blur radius re-composites the whole layer on every frame.
- Unmount the scrim when closed. A permanently mounted element at opacity 0 still participates in compositing.
- On iOS, overflow: hidden on the body does not reliably lock scroll — position: fixed with the offset restored on close is the version that works.
