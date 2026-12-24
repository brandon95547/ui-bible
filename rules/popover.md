# Popover

Interactive content anchored to a trigger and dismissible with no consequence — including the hover-raised preview card.

Also called: Hover Card, Coach Mark, Detail Popup, Anchored Overlay.

## Sizes

| Size | Height | Padding | Gap | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Compact | — | 10px | — | 12rem | — | A couple of toggles or a short preview. |
| Default | — | 14px | — | 15rem | 20rem | The default. Filters, display options, a short form. |
| Wide | — | 16px | — | — | 24rem | A hover card with an avatar and metadata, or a two-column set of options. |
| Max height | 50vh | — | — | — | — | Then the body scrolls with the header and footer pinned. |
| Offset | — | — | 6px | — | — | From the trigger, on every side. |
| Viewport margin | — | — | 8px | — | — | Minimum distance from any edge before flipping or shifting. |

## Parts

- **Width** (Content-sized, 12–24rem): Not matched to the trigger. A popover from a 32px icon button is still 15rem wide, because the content decides.
- **Max height** (50vh, then scrolls): Past half the viewport it is a dialog wearing an anchor, and the anchor relationship stops meaning anything.
- **Offset** (6px from the trigger): Close enough to read as attached; far enough that the trigger’s focus ring is not clipped by the panel.
- **Padding** (14px): One step below a card. A popover is transient and does not need the breathing room a permanent surface earns.
- **Elevation** (--shadow-e4): Above the page, below a dialog. A dialog opened from a popover must clearly sit above it.
- **Collision** (Flip, then shift): Flip to the opposite side first, then slide along the cross-axis. Both preserve the anchor; clipping destroys it.
- **Entrance** (scale 0.96 → 1, 120ms): Scaling from the anchor’s edge is what makes the panel read as emerging from the trigger rather than appearing over it.

## Do

- **Return focus to the trigger on close.** A keyboard user who presses Escape must land back on the control they opened. Dropping focus to the body sends them to the top of the page.
- **Give a hover card both delays.** 500ms before opening so a pointer crossing a link never triggers it; 300ms before closing so the pointer can travel into the card.
- **Flip before you clip.** A panel cut off by the viewport edge loses both its content and its anchor. Flipping to the opposite side keeps both.
- **Use aria-haspopup="dialog", not "menu".** The role sets the user’s expectation. Announcing a menu and then not providing arrow-key navigation is worse than announcing nothing.

## Don’t

- **Do not put a long form in one.** An outside click closes it with no warning. Anything worth confirming before discarding belongs in a Dialog.
- **Do not open a popover from a popover.** Two dismiss layers, two escape targets and a pointer path across both. Users cannot tell which click closes what.
- **Do not make it taller than half the viewport.** At that size the anchor relationship stops meaning anything and the user is looking at a dialog that closes if they miss.
- **Do not open a hover card with no delay.** Every pointer crossing the link fires it, and with no close delay the card cannot be reached before it disappears.

## Accessibility

- The panel edge must reach 3:1 against the page behind it. On an overlay surface in dark mode this is the easiest boundary to lose.
- A popover is not scrimmed, so its surface must be distinguishable from the content it covers by more than a shadow.
- Controls inside inherit their own contrast requirements — being in a transient panel does not exempt them.
- Key Enter / Space: On the trigger, opens the panel and moves focus to its first focusable element.
- Key Tab: Cycles within the panel while it is open. It is not a full focus trap, but focus must not escape into the page behind unnoticed.
- Key Esc: Closes and returns focus to the trigger. Always.
- Key Tab out: From the last element, closes the panel and continues into the page — a popover is not a modal.
- Key Arrow keys: Nothing at panel level. If the content wants arrows, it is a Menu.
- `aria-haspopup="dialog"` on The trigger: Not "menu" unless it genuinely is one. The announced role sets the keyboard expectation.
- `aria-expanded` on The trigger: Must track the real state. A hardcoded false is a silent and very common bug.
- `role="dialog"` on The panel: With aria-label or aria-labelledby pointing at its heading. An anonymous panel is announced as an unnamed region.
- `aria-controls` on The trigger: Points at the panel id, associating the two for assistive tech.
- `aria-modal="false"` on The panel: Explicit: content behind stays reachable. That is the difference from a Dialog.
- Focus: Opening moves focus into the panel; Escape returns it to the trigger. A hover card opened by hover must not steal focus — it opens on focus of the trigger too, so keyboard users reach it without the pointer. WCAG 1.4.13 also requires the card to stay open while the pointer is over it and to be dismissible with Escape.
- The trigger announces as "Display options, button, collapsed" then "expanded" when opened.
- The panel announces its own name on entry. A popover with no accessible name is a region the user has to explore to identify.
- Do not announce hover cards on hover alone — the same content must be reachable by focusing the trigger, or it does not exist without a mouse.
- Touch: There is no hover, so a hover card must have a tap behavior: tap the trigger to open, tap outside to close. Panels near the bottom of a phone screen are covered by nothing but are hard to reach — prefer a Drawer from the bottom edge for anything with more than a couple of controls. Keep the trigger visible when the panel opens, or the anchor relationship is lost.

## Notes

- aria-haspopup="menu" on a panel with no arrow-key navigation.
- aria-expanded hardcoded to false, so the open state is never announced.
- Focus dropped to the body on close instead of returning to the trigger.
- A long form inside, lost to an accidental outside click.
- A hover card with no delays, flickering and unreachable.
- A hover card with no focus trigger, invisible to keyboard users.
- Nested popovers, with two dismiss layers users cannot tell apart.
- Matching the panel width to the trigger, producing a 32px-wide panel from an icon button.
- Show the applied count on the trigger — "Filters (2)" — so the state is visible without opening the panel.
- Apply changes live where they are cheap to reverse, and add an explicit Apply only when the change is expensive. An Apply button on a column toggle is friction for nothing.
- Keep the trigger visually active while the panel is open. Without it, the user loses track of which control produced the panel.
- Close on scroll only when the anchor leaves the viewport. Closing on any scroll makes the panel feel fragile.
- For coach marks, allow permanent dismissal and never show more than about three in a sequence.
- Do not mount the panel until it opens. A table row with a popover per row is otherwise dozens of hidden panels of layout work.
- Compute placement on open and on resize, not on every scroll frame. Anchoring math in a scroll listener is the classic cause of jank.
- Share one panel instance across a list and re-point it at the active anchor.
- Animate transform and opacity only. Animating width or height re-lays-out the content and the controls visibly jump.
