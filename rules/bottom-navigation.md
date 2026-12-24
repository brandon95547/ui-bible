# Bottom Navigation

Three to five destinations in the thumb zone. A sixth item drops each target below the width where thumbs stop being accurate.

Also called: Tab Bar, Navigation Bar, Mobile Nav.

## Sizes

| Size | Height | Min width | Touch | Use |
| --- | --- | --- | --- | --- |
| Three items | 56px | 120px each | 56px | Simple apps. Generous targets. |
| Four items | 56px | 90px each | 56px | The most common. Comfortable on any phone. |
| Five items | 56px | 72px each | 56px | The ceiling. Fine on a 360px screen, tight below it. |
| Safe area | + env(safe-area-inset-bottom) | — | — | Added below the bar. Typically 34px on gesture-navigation phones. |
| FAB clearance | 16px above the bar | — | — | When a FAB is present, it floats above rather than sitting inside. |

## Parts

- **Bar height** (56px + safe area): The safe-area inset is added, not included. On a gesture-navigation phone that is another ~34px that belongs to the system.
- **Item width** (min 64px, flexes): Below 64px thumb accuracy drops measurably. That is what caps the bar at five destinations.
- **Icon** (18px in a 56 × 28 pill): The pill appears only on the active item. It is wider than the icon so the highlight reads as a target rather than as a badge.
- **Label** (12px, always visible): Small, but present. An icon-only bar turns recognition into recall on the surface with the least patience.
- **Count badge** (Top-right of the icon): Overlapping the icon rather than beside the label, so it does not change the item width when the count appears.
- **Background** (surface at 85% + blur): Translucent, so content scrolling underneath is faintly visible and the bar reads as floating above the list.

## Do

- **Keep the labels.** Eleven pixels is small, but it is always there. An icon-only bar makes the user remember what a glyph means on the device where they have the least attention.
- **Respect the safe-area inset.** On a gesture-navigation phone the bottom band belongs to the system. A bar that ignores it puts its targets under a swipe that dismisses the app.
- **Preserve each destination’s stack.** Returning to a tab should return the user where they were, not to its root. This is the behavior every native app has, and its absence is felt immediately.
- **Tap the active item to scroll to top.** A convention borrowed from iOS that costs nothing and saves a long scroll. Users try it on every app; it should work on yours.

## Don’t

- **Do not exceed five destinations.** At six, each target is under 64px on a standard phone. Mis-taps rise, and the labels start truncating to two characters.
- **Do not put an action in the bar.** The bar is destinations. A create button among them looks like a place to go, and tapping it produces a surface the back button cannot dismiss the way users expect.
- **Do not hide the bar on scroll.** It saves 56px and costs the user their anchor. It also reappears unpredictably on a small upward scroll, which is worse than never hiding at all.
- **Do not use it on desktop.** A bar pinned to the bottom of a 1440px window is a long way from the content and a long way from the cursor. Desktop navigation belongs at the top or the side.
- **Do not hide or disable an empty destination.** Navigation that comes and goes destroys the memory of where things are. Open it and explain what will be there.

## Accessibility

- The active item must be distinguishable from the inactive ones by more than color. Ours changes the fill, the icon color and the label weight together.
- The inactive label at 13px must still reach 4.5:1. Small text has no contrast exemption.
- The top edge of the bar must reach 3:1 against the content, or the bar merges into the list behind it.
- Key Tab: Reaches each destination. Bottom navigation is usually touch, but it must still be keyboard reachable.
- Key Enter: Navigates.
- Key ↑ from content: Nothing special — the bar is in DOM order after the main content, which is correct.
- `<nav aria-label="Primary">` on The bar: A named landmark, distinct from any other nav on the page.
- `aria-current="page"` on The active item: The only reliable way for a screen reader to convey which destination is active.
- `aria-label` on The count badge: "3 unread alerts", not "3".
- `DOM order` on The bar: Render it after the main content so screen-reader users reach the content first.
- Focus: The focus ring is inset, because the bar sits at the very bottom edge of the viewport and an outset ring would be clipped by the screen.
- Announced as "Alerts, 3 unread alerts, link, current page". The count needs its own accessible name.
- Keep the bar after the main content in the DOM. Navigation before content means every screen starts with four links.
- Do not change the bar between screens. WCAG 3.2.3 is about consistency, and a bar that varies destroys the positional memory it exists to build.
- Touch: 56px tall plus the safe-area inset, with each item at least 64px wide. The whole item — icon, pill and label — is one target; never make only the icon tappable.

## Notes

- Six or more destinations, dropping each target below the thumb-accuracy floor.
- Icon-only items, turning recognition into recall on the least forgiving surface.
- Ignoring the safe-area inset, putting targets under the home-indicator swipe.
- Rendering the bar before the main content in the DOM, so screen-reader users hear the navigation first on every screen.
- Hiding the bar on scroll, removing the anchor to save 56 pixels.
- Put the most-used destination first, on the left. It is where the thumb rests and where users look first.
- A badge on the bar should mean "something needs you", not "something happened". A permanent unread count on Alerts becomes invisible within a week.
- When a destination needs sub-navigation, use tabs inside it. Never a second bottom bar.
- Match the platform. iOS users expect a tap on the active tab to scroll to top; Android users expect the back button to return to the first destination.
- Keep all destination stacks mounted but only the active one visible if memory allows — remounting on every switch loses scroll position and refetches data.
- backdrop-filter on the bar re-composites on every scroll frame. It is worth it for one bar; do not add a second blurred surface.
- Prefetch the adjacent destinations on first render. Switching should be instant, and there are only ever four of them.
