# Drawer

An edge-anchored panel that slides over the page instead of replacing it. Pick it over a dialog when the thing behind still matters.

Also called: Bottom Sheet, Side Sheet, Side Panel, Off-canvas, Slide-over, Action Sheet, Navigation Drawer.

## How a bottom sheet behaves

The phone form of a drawer.

| Part | Rule |
| --- | --- |
| Height | As tall as its content, or two stops: half and full. |
| Handle | Shown when it can resize. Tapping it steps between the two, for people who cannot drag. |
| Top bar | Cancel on the left, title, Done on the right. |
| Closing | Swipe down, tap outside, or press Cancel. Ask first if work would be lost. |
| Width | 640px at most, centered, on anything wider than a phone. |
| How many | One at a time. |

## Sizes

| Size | Height | Padding | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| sm | — | 16px | 20rem | — | Filters, a short list of toggles, a summary. One column, no labels longer than the panel. |
| md | — | 20px | 26rem | — | The default. A single-column form of six to ten fields. |
| lg | — | 20px | 34rem | — | Two columns of key–value detail, or a form beside a preview. |
| xl | — | 24px | 44rem | — | The ceiling. Past this the page behind is gone and you have built a route without a URL. |
| Mobile | — | — | — | 100vw − 2rem | Navigation drawers only, below 640px. Keep the 2rem gutter. Tasks and filters use a bottom sheet instead. |
| Header | 56px | 16px 20px | — | — | Title, description, close. |
| Footer | 60px | 14px 20px | — | — | Right-aligned actions. |

## Parts

- **Scrim** (--ds-layer-scrim + 2px blur): Dims the page and absorbs the click that closes the panel. Its opacity is the difference between "the page is paused" and "the page is gone" — 72% in dark, 42% in light, because a white page needs far less dimming to read as inactive.
- **Panel** (min(26rem, 100vw − 2rem)): Full viewport height, anchored to one edge. The 2rem clamp keeps a sliver of scrim visible on small screens so the panel never reads as a whole new page.
- **Edge border** (1px --ds-border): A hairline on the anchored side. Shadow alone separates the panel in light mode but disappears in dark, where surfaces are lightened rather than shadowed.
- **Header** (20px / 16px, sticky): Title, optional description, and the close control. It does not scroll — the exit must be reachable no matter how far down the body the user has gone.
- **Close control** (32px icon button): Top corner on the panel’s inner side. Escape and the scrim also close, but a visible control is the only one a touch user can find without guessing.
- **Body** (20px padding, scrolls): The only scrolling region. The page behind is scroll-locked, so a stray wheel event cannot move the thing the user is using the drawer to inspect.
- **Footer** (14px / 20px, inset surface): Actions pinned to the bottom, right-aligned, primary last. Inset background so it separates from the body without a second border.
- **Elevation** (--shadow-e5): The highest tier below a dialog. It is above everything on the page but below anything the drawer itself opens.

## Do

- **Leave the context visible.** The strip of page beside the panel is what distinguishes a drawer from a dialog. If the panel is so wide that nothing shows, the choice of component no longer buys anything.
- **Anchor detail panels to the right.** Right is detail; left is navigation. Users have a spatial model built by every tool they use, and putting an inspector on the left makes it collide with the sidebar in that model.
- **Pin the actions to the bottom.** A save button that scrolls out of the panel is a save button users assume is missing. The footer stays put while the body scrolls, exactly as in a dialog.
- **Warn before discarding a dirty form.** A drawer has three exits — Escape, the scrim, and the close button — and all three are easy to hit by accident. A dialog has the same problem; a drawer has it three times over.
- **Return focus to what opened it.** The user was on a row. Closing the panel should put them back on that row, not at the top of the document, so the keyboard path in and out is symmetrical.

## Don’t

- **Do not open a drawer from a drawer.** Two stacked panels leave no context visible and no clear meaning for Escape. If the second panel is genuinely needed, replace the contents of the first and give it a back control.
- **Do not use one for a confirmation.** Confirmations need to be in the center of vision and impossible to ignore. A panel that slides in at the edge is the wrong amount of ceremony for "are you sure?".
- **Do not put a whole workspace in one.** If it has tabs, its own toolbar and ten minutes of work in it, it needs a URL. Users will refresh, deep-link and open in a new tab, and a drawer supports none of those.
- **Do not leave the background scrollable.** Wheeling inside a modal drawer that has no overflow scrolls the page behind it. The user returns to a list that has moved and loses the row they were inspecting.
- **Do not animate slower than ~300ms.** The slide is meant to explain where the panel came from, and it has done that in a quarter of a second. Beyond that it is a delay the user pays on every open.

## Accessibility

- The panel must reach 3:1 against the scrimmed page behind it, or the edge dissolves. In dark themes the scrim alone is not enough — the panel needs a lighter surface as well.
- The scrim is decorative but functional: too light and the page behind competes for attention, too dark and the retained context becomes unreadable. It is not the same value in both themes — 72% over a dark page, 42% over a white one.
- The close control is an icon-only button and still needs 3:1 for its glyph, at 32px, in the corner where it will be tapped in a hurry.
- Key Escape: Closes the drawer and returns focus to the trigger. Prompt first if the form is dirty.
- Key Tab: Cycles inside the panel only. The page behind is inert while the drawer is modal.
- Key Shift + Tab: Cycles backward, wrapping from the first element to the last.
- Key Enter: Submits, when the panel contains a form with a primary action.
- `role="dialog"` on The panel: A drawer is a dialog that happens to be anchored to an edge. The role is the same; only the geometry differs.
- `aria-modal="true"` on The panel: Only when it really is modal. On a non-modal panel this lies to the screen reader about whether the page behind is available.
- `aria-labelledby` on The panel: Points at the header title. Without it the panel announces as an unnamed dialog.
- `aria-describedby` on The panel: Points at the description, when there is one. Keep it to one line — it is read in full on open.
- `aria-expanded` on The trigger: Reflects whether the panel it controls is open, so the state is available without leaving the trigger.
- Focus: On open, focus moves to the panel itself — not to the first field, which would skip the title on the way in. On close it returns to the element that opened it. Focus is trapped for as long as the panel is modal, and released the moment it is not.
- Announced as "api-gateway, dialog" with the description following. The panel needs an accessible name even when the title is visually obvious.
- Everything outside the panel is hidden while it is open — either with inert on the page container or aria-hidden on the siblings. Without it, a screen reader wanders into a page the sighted user cannot see.
- The close button needs a real label. "Close panel" beats "Close", which is ambiguous when a dialog can also be open.
- Do not move focus into the body automatically on open. The user hears the title first, then chooses to Tab in.
- Touch: The close control is 32px visually with a 44px hit area. On mobile the panel fills the viewport minus a 2rem gutter, and that gutter is a real dismiss target, not decoration.

## Notes

- Drawers stacked on drawers, leaving no context and no clear target for Escape.
- A panel wide enough to cover the page, which throws away the only advantage a drawer has.
- Escape discarding a half-filled form with no confirmation.
- Focus left on the trigger when the panel opens, so a screen reader never hears the title.
- aria-modal="true" on a panel whose background is still clickable, which tells assistive tech the opposite of the truth.
- The page behind scrolling when the wheel reaches the end of the panel body.
- Give the drawer a URL parameter — ?panel=api-gateway. It costs one line, and it makes the panel linkable, refreshable and back-button-friendly without turning it into a route.
- When the drawer edits a row, highlight that row behind the panel. It answers "which one am I editing?" without the user having to remember.
- Prev/next arrows in the header turn a detail drawer into a review queue. Reviewing forty items without closing the panel forty times is a large win for a small control.
- Below the tablet breakpoint, swap the drawer for a bottom sheet. Same content and same state — an edge panel on a phone is a full-screen takeover with extra steps.
- One drawer per screen. If two features both want one, they want the same one with different contents.
- Unmount the contents when closed. A drawer that stays mounted keeps its subscriptions, its timers and its stale form state, and users notice when it reopens showing the previous row.
- Animate transform only. Animating width or inset-inline-end lays out every frame and drops the panel to a visible stutter on a long list.
- Fetch the detail when the row is selected, not when the drawer finishes animating. The 260ms of slide is free loading time.
- Scroll-lock the page with overflow: hidden plus a scrollbar-width pad, or the content behind jumps sideways as the drawer opens.

## Sources

- [Apple: sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)
