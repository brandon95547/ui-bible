# Mobile Patterns

One hand, one thumb, an unreliable network and a screen the system partly owns. Every mobile rule follows from those four facts.

## Sizes

| Size | Height | Padding | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Touch target | 44px | — | — | 44px | 44px | The floor. Padding counts. |
| Comfortable target | 48px | — | — | — | 48px | Primary actions and anything used one-handed while walking. |
| List row | 44–56px | 0 16px | — | — | — | Single or two-line rows. |
| Top bar | 44–56px | — | — | — | — | Plus the top safe-area inset. |
| Bottom nav | 56px | — | — | — | — | Plus the bottom safe-area inset. |
| Edge gutter | — | 16px | — | — | — | Both sides. Never flush to a curved edge. |
| Input font size | — | — | 16px | — | — | Below 16px, iOS zooms the page on focus and does not zoom back. |
| Swipe threshold | — | — | — | 64px | — | Past this, the action commits on release. |
| Pull threshold | 56px | — | — | — | — | Past this, the refresh fires on release. |

## Parts

- **Status bar / notch** (env(safe-area-inset-top)): The system’s. Content underneath it is clipped on some devices and hidden behind a camera on others. Never hardcode its height — it differs per handset.
- **Top bar** (44–56px): Title and at most two actions. It is in the hard-to-reach zone, which is why frequent actions do not live here — only Back does, because the system put it there.
- **Content well** (the scrolling region): One scroll context. Nested scrolling areas on touch are near-impossible to control with a thumb and should be designed out.
- **Row height** (44px minimum): The floor for anything tappable. Padding counts toward it — the visible mark can be small provided the hit area is not.
- **Thumb arc** (bottom third): The comfortable zone for a one-handed grip. Everything used often belongs inside it; anything destructive belongs outside it.
- **Bottom navigation** (56px + inset): Three to five destinations, inside the arc, with labels. The inset is added below the bar, not absorbed into its height.
- **Home indicator** (env(safe-area-inset-bottom)): Roughly 34px on a gesture-navigation phone, and it is not yours. A target here competes with the swipe that closes the app.
- **Edge gutters** (16px): Content clears the edge because a curved screen distorts the last few pixels — and because the hand wrapping the phone rests there.

## Do

- **Put the primary action in the thumb arc.** The bottom third is where a one-handed grip can reach without moving the phone. Everything used often belongs there; the top-right corner is the worst place on the screen.
- **Make the hit area bigger than the mark.** A 16px icon can have a 44px target. Padding counts, so there is no conflict between a clean visual and a forgiving one.
- **Use env() for every system inset.** The notch and the home indicator differ per device and change between generations. A hardcoded 34px is right on one handset and wrong on the next.
- **Give every gesture a visible twin.** Swipe-to-archive is invisible until someone tries it. The same action must exist in a menu or a detail view, or a large share of users will never have it.
- **Set inputs to 16px.** iOS zooms the whole page when a field smaller than 16px takes focus, and does not zoom back out. It is the single most common mobile form bug.
- **Design the offline state.** Phones lose signal in lifts and tunnels mid-action. Queue the write, show what is pending, and never let a failure look like data quietly disappearing.

## Don’t

- **Do not put frequent actions in the top corners.** Reaching the top-left of a large phone one-handed means shifting your grip, and dropping the phone is a real cost. Back lives there only because the system put it there.
- **Do not take the system’s gestures.** An edge swipe is back on both platforms and a bottom swipe is home. A carousel that starts at the screen edge is a carousel that navigates away instead.
- **Do not rely on hover.** There is none. A tooltip, a hover preview or a reveal-on-hover row action simply does not exist on a phone, and the first tap will fire whatever is underneath.
- **Do not shrink a desktop table.** Six columns at 320px is unreadable and horizontally scrolling tables are painful with a thumb. Turn each row into a card carrying only the fields that matter.
- **Do not make a gesture the only way.** WCAG 2.5.1: any path-based or multi-point gesture needs a single-pointer alternative. It is also plain sense — most users never discover a gesture nobody showed them.
- **Do not place a destructive action under the thumb.** The comfortable zone is where accidental taps land. Delete belongs where the thumb has to travel deliberately, and it belongs behind an Undo.

## Accessibility

- Mobile screens get used outdoors. Contrast that passes indoors at 4.5:1 can be unreadable in sunlight, so treat the minimum as a minimum rather than a target.
- Do not lower contrast to fit more on screen. If it does not fit at readable contrast, it does not fit.
- Test with the display at low brightness and with a smudged screen. Both are the normal condition, not an edge case.
- Key External keyboard: Phones and tablets support them. Every control still needs to be reachable and focusable.
- Key Switch control: Steps through focusable elements one at a time — which is why gesture-only actions exclude people entirely.
- Key Escape / Back: The system back gesture must dismiss the topmost layer, exactly as Escape does on desktop.
- `Target size` on Every control: WCAG 2.5.8 sets 24px as the AA floor; 44px is the practical one. The spacing exception only helps if the neighbors are genuinely far enough away.
- `Pointer cancellation` on Every button: WCAG 2.5.2: fire on pointer-up, not pointer-down, so a user can slide off a mis-aimed control to abort. Never act on touch-start.
- `Gesture alternative` on Swipe and long-press actions: WCAG 2.5.1 requires a single-pointer path to anything a gesture does. A visible button satisfies it.
- `Orientation` on The app: WCAG 1.3.4: do not lock to portrait. Someone with a mounted device may have no choice about how it is held.
- `aria-live` on Refresh and offline states: A spinner that means nothing to a screen reader needs "Refreshing" and "Updated" announced politely.
- Focus: The software keyboard covers up to half the screen. Scroll the focused field into the remaining space, and never let the keyboard hide the submit button — that is the single most common mobile form failure. Use dvh rather than vh so the layout tracks the visible viewport instead of an idealized one.
- VoiceOver and TalkBack take over the touch gestures entirely. Any custom gesture must have a real control behind it, or it does not exist under a screen reader.
- Announce refresh states. A spinner conveys nothing; "Refreshing" and then "Updated, 6 items" conveys the same thing the animation does for everyone else.
- Group list rows sensibly. A row read as six separate fragments is exhausting to move through at speed.
- Respect the system text size. A user at 200% text has told the operating system something important, and a layout that clips at that size is a reflow failure.
- Touch: This entire page is the touch section. The short version: 44px targets, act on pointer-up, respect the safe areas, never require a gesture, keep frequent actions in the bottom third, and keep destructive ones out of it.

## Notes

- Targets under 44px, inherited straight from the desktop layout.
- Ignoring safe areas, so the last row sits under the home indicator.
- Gestures with no visible equivalent, invisible to most users and impossible under a screen reader.
- Hover-dependent interfaces, where the first tap fires the thing underneath.
- Inputs under 16px, causing iOS to zoom and never zoom back.
- vh instead of dvh, so the keyboard covers the submit button.
- Horizontally scrolling tables that a thumb cannot control.
- Destructive actions in the comfortable zone, where accidental taps land.
- Acting on pointer-down, so a mis-aimed tap cannot be aborted.
- Test one-handed on the largest phone you support. The top-left corner of a 6.7-inch screen is genuinely out of reach, and no amount of desk testing reveals that.
- Test with a thumb, not an index finger. Pointing at a screen you are holding flat is a completely different level of precision from how the device is actually used.
- Add viewport-fit=cover to the meta tag or env(safe-area-inset-*) reports zero everywhere and the layout looks fine right up until it ships.
- Prefer a bottom sheet to a dialog on every mobile surface. It arrives where the thumb is and leaves the same way.
- Undo beats confirm. A snackbar with Undo costs one tap when wrong; a confirmation dialog costs one tap every single time.
- Keep tap animations under about 100ms. Anything slower reads as lag rather than as feedback, and on touch the feedback is all the user has.
- Phones drop background tabs without asking. After a reload, restore the page, the scroll position and any unsent text.
- Shaking or tilting the phone can be a shortcut, never the only way, and people can turn it off.
- Mobile CPUs are several times slower than the laptop you are testing on, and the network is worse. Budget accordingly rather than optimistically.
- Animate transform and opacity only. Anything else drops frames on a mid-range Android, which is the median device for most products.
- Virtualize long lists and keep images sized. Layout shift on a phone moves the thing someone was about to tap.
- Use passive scroll listeners. A non-passive touchmove handler blocks scrolling on the main thread and produces the classic sticky-scroll feel.
- Serve smaller images to smaller screens. A 2000px hero on a 390px phone is bandwidth spent on a device that has the least of it.
- Cache aggressively and render from cache first. On a slow connection, showing yesterday’s list instantly beats showing a spinner for four seconds.
