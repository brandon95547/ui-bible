# Toast

Transient confirmation that something happened. It disappears on its own, which means it must never carry the only copy of anything important.

Also called: Notification, Snackbar, Flash Message, Growl.

## Sizes

| Size | Height | Padding | Gap | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Single line | 52px | 14px | — | 384px | “Copied to clipboard.” No description, no action. |
| Two line | 76px | 14px | — | 384px | Title plus one line of detail. The common case. |
| With action | 104px | 14px | — | 384px | Adds an Undo or a View link below the description. |
| Stack | — | — | 10px | 384px | Four visible maximum. Older toasts are dropped, not queued. |
| Mobile | — | — | — | calc(100vw − 40px) | Full width minus the gutters, anchored bottom above the safe area. |

## Parts

- **Width** (384px, capped to the viewport): About 55 characters per line — narrow enough to read in one glance, wide enough for a real sentence.
- **Surface** (--ds-surface-overlay + e4): Overlay-level elevation, because it floats above everything including dialogs’ scrims in some flows.
- **Position** (Bottom-right, 20px inset): Out of the reading path and away from the primary action. Top-center collides with OS notifications.
- **Duration** (4s + chars ÷ 18, max 9s): Computed from the text length. A fixed three seconds is unreadable for anything longer than one word.
- **Action** (Exactly one, text style): A second action turns an announcement into a decision, and decisions must not disappear on a timer.
- **Entrance** (slide-up 220ms emphasized): 8px of travel plus a fade. Enough to catch peripheral vision without pulling the eye off the task.

## Do

- **Scale the duration to the text.** Four seconds plus reading time. A fixed three seconds means a two-line message is gone before it is finished, and users learn to ignore toasts entirely.
- **Offer Undo instead of a confirmation dialog.** A dialog interrupts everyone to protect against a mistake most people never make. Undo lets the common case be fast and still makes the rare case recoverable.
- **Make anything copyable persistent.** An error ID or a support reference disappearing after six seconds is a guaranteed support ticket. Persistent toasts wait for a deliberate dismiss.
- **Pause the timer on hover and focus.** A user who has moved the pointer onto the toast is reading it. Continuing to count down is actively hostile.

## Don’t

- **Do not put critical information in a toast.** It disappears. If the user looked away, the information is gone with no way to retrieve it — and there is no history to scroll back through.
- **Do not queue a backlog.** Twelve toasts appearing one after another for eleven seconds is a log file with animation. Cap the stack and collapse repeats into a count.
- **Do not toast something already visible.** If the row appeared in the table, the user saw it. A toast saying "Row added" is redundant motion competing with the change it is describing.
- **Do not put a form or two actions in a toast.** A decision cannot have a timeout. Anything requiring more than one tap is a dialog or an inline surface, not something that vanishes.

## Accessibility

- The overlay surface is lighter than the page in dark mode and white with a shadow in light mode, so both need their own contrast check against the toast text.
- The action link must reach 4.5:1 against the toast background and must not rely on color alone — ours underlines on hover and focus.
- Key Tab: Reaches the action and the dismiss button once a toast is present.
- Key Esc: Dismisses the most recent toast when focus is inside the toast region.
- Key F6: Some screen readers use this to jump to the notification region. Keeping the region labeled makes that work.
- `role="region" + aria-label` on The toast container: "Notifications". Lets a screen-reader user navigate back to it deliberately.
- `role="status"` on Non-error toasts: Announced at the next pause. The container must exist before the toast is added.
- `role="alert"` on Danger toasts: Interrupts. Reserved for failures the user needs to know about immediately.
- `aria-live` on The container: polite or assertive to match. Setting it on the toast itself is too late — the region has to pre-exist.
- `aria-label` on The dismiss button: "Dismiss notification". Never a bare ×.
- Focus: A toast must never steal focus. It appears, it is announced, and the user carries on typing. Focus only moves into it if the user tabs there deliberately.
- The live region must be in the DOM on page load. Mounting the container and the toast together means many screen readers announce nothing.
- Keep the announcement short — the title alone is usually enough. Screen-reader users cannot skim a toast the way sighted users can.
- WCAG 2.2.1 means auto-dismiss must be adjustable or avoidable. Pause on hover and focus as a courtesy, and never let the only copy of a message disappear: the same information has to exist somewhere else.
- Touch: On mobile, anchor to the bottom above the safe-area inset and make the whole toast swipeable to dismiss. Keep it clear of any bottom navigation — a toast covering the tab bar is a trap.

## Notes

- Mounting the live region at the same moment as the toast, so screen readers announce nothing at all.
- Using a fixed three-second duration, which makes any two-line message unreadable.
- Putting the only copy of an API key, error ID or confirmation number in a toast.
- Stealing focus when a toast appears, which throws a keyboard user out of the field they were typing in.
- Placing toasts top-center on mobile, where they collide with the OS notification shade.
- Collapse repeats: "3 rows deleted" instead of three separate toasts. Group by action type within a short window.
- If the toast holds the only way back, it stays until dismissed. If the item can also be restored from a trash or archive, it may time out. Either way the action must be genuinely reversible — a fake Undo that fails is worse than no Undo.
- On mobile, support swipe-to-dismiss. It is the gesture users already expect and it removes the need for a small × target.
- If a background job takes minutes, do not toast at the start and the end. Toast at the end only, or use a persistent progress surface.
- Render toasts in a portal at the body. Inside a transformed ancestor, position: fixed silently stops being fixed.
- Clear timers on unmount. A dangling setTimeout that calls setState after the provider unmounts is a classic React warning and a real leak.
- Cap the array rather than queueing. An unbounded queue during a burst of events keeps animating long after the burst is over.
- Animate transform and opacity only. A stack of four toasts animating layout properties drops frames on low-end devices.
