# Carousel

Sequential content shown a frame at a time, with the accessibility and engagement debt that always comes attached.

Also called: Slideshow, Content Slider, Coverflow.

## Sizes

| Size | Height | Gap | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Frame | Content-driven | — | 80% with peek | — | — | Peek at 80% is the standard. 100% removes the affordance entirely. |
| Arrow | 32px | — | 32px | — | 44px on coarse pointers | Always visible, disabled at the ends, never removed. |
| Dot | 8px | — | — | — | 24px target | The target is padding. Growing the dot itself makes the row read as a control panel. |
| Dot row | — | — | — | 6 dots | — | Past six, switch to a counter alone — nobody counts fourteen dots. |
| Gap | — | 12px | — | — | — | Between frames, so a set of cards does not read as one wide image. |

## Parts

- **Track** (scroll-snap-type: x mandatory): A scroll container, not a transform. The browser supplies momentum, touch physics and reduced-motion handling for nothing.
- **Peek** (80% frame width): The sliver of the next frame is the affordance. Without it, nothing on screen says there is more than one.
- **Gap** (12px between frames): Enough that frames read as separate objects. Zero makes a set of cards read as one wide image.
- **Arrows** (32px, always visible): Never hover-revealed: hover does not exist on touch, which is where carousels are used most. Disabled at the ends rather than removed.
- **Dot** (8px dot, 24px target): The target is padding around the dot. An 8px hit area is unusable, and growing the dot makes the row look like a control panel.
- **Counter** ("2 of 4", aria-live): The only feedback a non-visual user gets that the frame changed, and the only exact position readout for everyone else.
- **Autoplay interval** (≥5s, pause on hover): Anything faster is unreadable. Under WCAG 2.2.2, anything moving for more than five seconds needs a pause control.

## Do

- **Build it on scroll-snap.** The browser gives you momentum, touch physics, keyboard scrolling and reduced-motion handling. A transform-based carousel reimplements all of it and gets some wrong.
- **Show a sliver of the next frame.** The peek is the only thing that says "there is more". Dots are a fallback most people never look at.
- **Keep arrows visible and disable at the ends.** Hover-revealed arrows do not exist on touch. Removing them at the ends shifts the layout at exactly the moment the user reaches the boundary.
- **Announce the position.** "2 of 4" in a live region is the only feedback a non-visual user gets that anything moved, and the only exact readout for everyone else.

## Don’t

- **Do not autoplay without a pause control.** It fails WCAG 2.2.2 outright, and it moves content while people are reading it. If it must autoplay, it must also stop.
- **Do not put important content past frame one.** The evidence is consistent: later frames are seen by a small fraction of visitors. If it matters, it does not belong in a carousel.
- **Do not use dots past about six frames.** Nobody counts fourteen dots, and each one is a 24px target for a one-in-fourteen chance of being useful. Use the counter alone.
- **Do not rotate a marketing hero.** A rotating hero consistently underperforms a single strong message. Each slide dilutes the one before it and none of them get read.

## Accessibility

- Arrows sit over arbitrary content, so they need their own surface — a smoked-glass button, not a bare glyph over a photograph.
- The active dot must differ from the inactive ones by more than opacity; at 8px a subtle difference is invisible.
- Any text over a media frame needs a scrim or a solid panel behind it. Contrast against an unknown image is not something you can assert.
- The counter is content and owes 4.5:1.
- Key Tab: Reaches the previous and next buttons, the dots, and any interactive content inside the current frame.
- Key ← / →: Moves between frames when focus is on the dot group. Also scrolls the track natively when it has focus.
- Key Home / End: Jumps to the first or last frame.
- Key Space: Toggles autoplay when focus is on the play/pause control.
- `aria-roledescription="carousel"` on The container: With aria-label naming its purpose. It tells assistive tech this is a rotating region before anything moves.
- `aria-roledescription="slide"` on Each frame: With aria-label "2 of 4". Position is the single most useful thing a frame can announce.
- `aria-live="polite"` on The counter: Off while autoplay is running — an auto-advancing live region is a screen reader talking over the user.
- `role="tablist" / "tab"` on The dots: With aria-selected. Each dot needs a real label; a bare dot announces as an unnamed button.
- `aria-hidden` on Off-screen frames: Only when they are genuinely not visible. With peek, the next frame is partly visible and must not be hidden.
- Focus: Moving to a frame must not steal focus from whatever the user was doing. Interactive content inside an off-screen frame must be removed from the tab order — otherwise Tab scrolls the track sideways to something the user cannot see, which is deeply disorienting.
- Announce position on change: "Slide 2 of 4". Nothing else about the movement is useful.
- Turn the live region off while autoplay is running. A region that announces every five seconds is a screen reader talking over its user.
- Off-screen frames must be inert. A user tabbing into an invisible frame has no way to understand where they are.
- Touch: Swipe is the primary interaction here and scroll-snap gives it to you correctly. Arrows must still exist for WCAG 2.5.7 — swipe cannot be the only path. Keep the peek: it is even more important on a phone, where the dots are small and easily missed. Never trap vertical scrolling inside a horizontal carousel; scroll-snap on one axis leaves the other alone.

## Notes

- Autoplay with no pause control, failing WCAG 2.2.2.
- Hover-revealed arrows, which do not exist on touch.
- No peek, so nothing indicates there is more than one frame.
- Off-screen frames left in the tab order, so Tab scrolls sideways to invisible content.
- Dots as the only position indicator past six frames.
- A transform-based implementation that loses momentum, touch physics and reduced-motion handling.
- Important content on slide three, which almost nobody sees.
- Arrows removed at the ends, shifting the layout at the boundary.
- Before building one, check whether a horizontally scrollable row of cards would do. It usually would, with no dots, no arrows and no state to manage.
- Do not loop by default. Reaching the end is the only signal a user gets that they have seen everything, and looping removes it.
- Read the index back from the scroll position rather than tracking it separately, so a swipe and a button press cannot disagree.
- Lazy-load frames beyond the next one, but never lazy-load the first — it is the one almost everyone sees.
- If the frames are links or cards, make the whole frame the target rather than a small button inside it.
- Scroll-snap runs on the compositor. A JavaScript transform carousel runs on the main thread and stutters exactly when the page is busiest.
- Debounce the scroll handler that derives the index. It fires far more often than the frame actually changes.
- Use content-visibility: auto on off-screen frames so their layout is skipped until they scroll in.
- Clear the autoplay timer on unmount and on every user interaction. An orphaned interval scrolling a removed element is a memorable bug.
