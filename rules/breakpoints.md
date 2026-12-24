# Breakpoints

Five thresholds, chosen from where layouts actually break rather than from a list of phone models. Plus the rule that most components should not use them at all.

## Sizes

| Size | Padding | Min width | Use |
| --- | --- | --- | --- |
| base | 24px | 0px | One column. Bottom nav. Full-screen dialogs. Tables as cards. |
| sm | 32px | 640px | Two-up cards. Paired form fields. Centered dialogs. Navigation becomes a labeled rail. |
| md | 32px | 768px | Real tables. Persistent secondary navigation. |
| lg | 40px | 1024px | Permanent sidebar, or a rail with master–detail. Three-up grids. |
| xl | 40px | 1280px | Right rail. Master–detail beside the full sidebar. Four-up grids. |
| 2xl | 40px | 1536px | Content caps at 76rem. Nothing new appears. |

## Parts

- **Base** (0px, unqualified): Mobile is not a breakpoint — it is the default. Everything else is progressive enhancement on top of a layout that already works.
- **sm — 640px** (40rem): Where two form fields can sit side by side at a comfortable measure, and where a dialog can stop being full-screen.
- **lg — 1024px** (64rem): The most consequential one. A 268px sidebar plus a 68ch content column plus gutters needs about 1024px; below it, the sidebar must collapse.
- **xl — 1280px** (80rem): Enough room for a third region. The on-this-page rail in this Bible appears here and not before.
- **Container queries** (@container (min-width: …)): The default tool for components. Viewport breakpoints are reserved for the shell, which is the only thing that genuinely knows about the viewport.

## Do

- **Write min-width queries only.** Mobile-first means every rule adds rather than overrides. Mixing min and max produces overlapping ranges and bugs that exist at exactly one width.
- **Reach for container queries first.** A component that adapts to its own slot works in a sidebar, in a modal, in a two-column layout and in a full-width page — with one rule instead of four.
- **Use clamp() instead of stepped type.** Continuous interpolation has no jump and no gaps. Three breakpoints for a heading size means three sizes and infinitely many widths where none of them is right.
- **Query capability for capability.** Touch targets depend on the pointer, not the window. A 1024px tablet needs 44px targets; a 700px browser window on a desktop does not.
- **Give tablets their own navigation.** Between 640 and 1023px, use a rail with an icon and a label for three to seven destinations. A stretched phone bar or a hidden menu wastes the screen.
- **Design for short windows too.** A phone on its side is wide enough for a tablet layout and has almost no height. Under 480px tall, unpin headers and footers and show one pane.
- **Check for any touch input.** A laptop with a touchscreen reports its trackpad first, so pointer: coarse never matches. Use any-pointer: coarse to enlarge targets.
- **Set container-type to inline-size.** With size, a box that has no set height collapses to nothing. A container cannot query itself, so put it on a wrapper.

## Don’t

- **Do not add a breakpoint per device.** Device dimensions change every year and never covered the real distribution anyway. Add a breakpoint when the content breaks, and only then.
- **Do not hide content on small screens.** If it matters on desktop it matters on a phone. Hiding it says the mobile user deserves less product — and it is the most common cause of "I can only do this on my laptop".
- **Do not put media queries inside reusable components.** The component now depends on where the page thinks it is rather than on the space it actually has. Drop it into a sidebar and it lays out for a viewport it cannot see.
- **Do not equate small screen with touch.** A 900px browser window on a desktop is a mouse. A 1180px iPad is a finger. Screen width has never been a reliable proxy for input method.

## Accessibility

- Contrast requirements do not change with viewport, but text often gets smaller on mobile — verify at the smallest size you actually ship.
- Key Tab: Focus order must stay sensible at every breakpoint. If a layout reorders visually, the DOM must reorder with it.
- Key ⌘ / Ctrl +: At 400% zoom a 1280px window behaves like a 320px one. That is the actual WCAG reflow test.
- `meta viewport` on <head>: width=device-width, initial-scale=1. Never add maximum-scale or user-scalable=no — both block pinch zoom and fail WCAG 1.4.4.
- `orientation` on Media query: Content must work in both orientations. Locking to one fails WCAG 1.3.4 unless the orientation is essential, which it almost never is.
- `hidden vs display:none` on Responsive hiding: Both remove content from assistive tech. If it should stay available, move it rather than hiding it.
- Focus: Focus must stay visible after a breakpoint change. If the focused element moves into a collapsed region, move focus explicitly rather than letting it fall to <body>.
- Screen-reader users on a desktop may be at a large viewport with 400% zoom. Do not assume "large viewport" means "everything fits".
- Content hidden with display: none at one breakpoint is gone for everyone at that breakpoint, including assistive tech.
- Touch: Reflow must work at 320 CSS pixels wide with no horizontal scrolling — equivalent to 1280px at 400% zoom. That is the requirement, not "looks fine on my phone".

## Notes

- Adding maximum-scale=1 or user-scalable=no to the viewport meta tag. It blocks pinch zoom and is a direct WCAG failure.
- Using vh for full-height layouts on mobile, where the browser chrome collapses and the value is wrong for most of the scroll.
- Hiding the primary navigation on desktop behind a hamburger. Space exists; use it.
- Testing only at the exact breakpoint values. Bugs live between them, at 900px and 1150px.
- Define breakpoints in rem rather than px. A user with a 24px root font hits each threshold at a smaller pixel width, which is exactly right — their content is physically larger.
- Test at 320px. It is the narrowest viewport WCAG requires and the width a 1280px window becomes at 400% zoom.
- When you find yourself wanting a sixth breakpoint, you almost certainly want a container query on the component that is misbehaving.
- Landscape phones are wider than portrait tablets. Never assume a wide viewport means a large device.
- What each component becomes at each size is in one table, on Choosing a Component.
- Media queries are free — they are evaluated during style resolution with no JavaScript involved. matchMedia in React costs a listener and a re-render per change.
- Do not render both a mobile and a desktop tree and hide one. You pay for both in DOM size, both in data fetching, and both in hydration.
- container-type: inline-size creates a containment context, which usually improves layout performance by bounding the recalculation.
- Responsive images with srcset and sizes prevent a phone downloading a 2400px hero. This is typically the single largest mobile performance win available.

## Sources

- [Android: window size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)
- [web.dev: media features](https://web.dev/learn/design/media-features)
- [web.dev: container queries](https://web.dev/learn/css/container-queries)
