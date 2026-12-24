# Banner

Persistent, in-flow messages that stay until the situation changes. If it should disappear on its own, it is a toast.

Also called: Alert, Inline Notification, Callout, Message Bar, Notice.

## Sizes

| Size | Padding | Radius | Gap | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Quiet | 14px | 12px | — | 68ch | Dense pages where a tinted block would be too loud. Border only. |
| Default | 14px | 12px | — | 68ch | Everything. Tinted fill plus a border. |
| With actions | 14px | — | 6px above actions | 68ch | Up to two actions. A third means it should be a dialog. |
| Callout | 12px 16px | 0 8px 8px 0 | — | 68ch | Editorial emphasis inside prose. Left rule instead of a full border. |

## Parts

- **Icon** (17px, tone-colored): The redundant encoding for the tone. It is the reason the message still works in grayscale and in high-contrast mode.
- **Icon gutter** (12px): Title, body and actions all align to the same left edge past the icon, so the text block reads as one column.
- **Fill** (14% alpha tint): A tint, not a solid. A solid status color behind body text cannot reach 4.5:1 in both themes.
- **Border** (1px at 34% alpha): Reaches 3:1 against the surface, which WCAG requires of any meaningful boundary — and it is what survives High Contrast Mode.
- **Title and body** (15px / 500 and 14px / 400): The body is --ds-fg-secondary, not the tone color. Coloring the whole message red reduces legibility and overstates the severity.
- **Actions** (Max 2, 6px above): Two actions is the ceiling. A third means the user is making a decision, and decisions belong in a dialog.

## Do

- **Say what happened and what to do.** An alert with no next step is a complaint. "Payment declined" plus "Update card" turns a dead end into a task the user can complete.
- **Put it where the condition applies.** A billing warning belongs on the billing page. A global banner on every screen is read once and then filtered out permanently.
- **Pair the tone with an icon and a word.** Color alone fails in grayscale, for color-blind users, and in High Contrast Mode. The icon and the title carry the severity independently.
- **Only allow dismissal when it is honest.** If the condition is still true after the alert is closed, the close button hides a real problem. Unresolved states should have no dismiss control.
- **Put the most severe first.** Error, warning, success, information. Two banners are already too many; combine them if you can.

## Don’t

- **Do not stack four alerts.** A wall of banners pushes the actual content below the fold and guarantees none of them is read. Consolidate, or move the low-priority ones somewhere else.
- **Do not use danger for something that is merely notable.** Red means broken or irreversible. Spending it on "your trial ends in 14 days" means users stop believing red when a service actually fails.
- **Do not put a form inside an alert.** An alert states a condition. Once it contains inputs it is a task surface, and it should be a card, a section, or a dialog with proper form semantics.
- **Do not use role="alert" for non-urgent messages.** role="alert" interrupts a screen reader mid-sentence. Using it for a success message makes the product hostile to listen to.

## Accessibility

- Title and body sit on a tint, so both must be verified against the composited color, not against the raw surface.
- The icon uses the -text token because it sits on the tint. Using the solid tone color there lands around 3:1 and fails.
- The border must reach 3:1 — it is the boundary that makes the alert a distinct region.
- Key Tab: Reaches the actions and the dismiss button. The alert body itself is not focusable.
- Key Enter / Space: Activates the focused action.
- Key Esc: Does nothing. An alert is in-flow, not an overlay — Escape belongs to dialogs.
- `role="alert"` on Danger only: Interrupts immediately. Correct for errors, hostile for anything else.
- `role="status"` on Info, success, warning: Waits for a natural pause in the screen reader’s output.
- `aria-live` on The container: assertive for danger, polite for everything else. Must be in the DOM before the content changes, or nothing is announced.
- `aria-labelledby` on The alert: Points at the title, so the alert has a name in the landmarks list.
- `aria-label` on The dismiss button: "Dismiss payment warning", not just "Dismiss". A page with three alerts needs three distinct names.
- Focus: After a failed form submit, move focus to the error summary alert with tabIndex={-1}. It is the one case where an alert should take focus, and it saves keyboard users from hunting for what went wrong.
- A live region must exist in the DOM before its content changes. Rendering the whole alert at once means many screen readers announce nothing.
- Do not announce a static alert that was present on page load — it is read in normal document order and a live region would duplicate it.
- Keep the title short and put it first. Screen-reader users hear the whole alert; front-loading the point matters more than in visual reading.
- Touch: The dismiss button is 28px visually and padded to 44px on coarse pointers. Keep it clear of the action buttons so a mis-tap does not dismiss instead of acting.

## Notes

- Using role="alert" for success messages, so the screen reader interrupts the user to say "Saved".
- Rendering the live region and its content at the same moment, so nothing is announced at all.
- Coloring the entire message body in the tone color, which reduces legibility and makes every alert feel like an emergency.
- Putting a dismiss button on a condition that is still true, so the problem is hidden rather than resolved.
- Global banners that appear on every page. They are read once, then permanently filtered out.
- Write the action label before the message. If you cannot name a next step, the alert probably should not exist.
- For an alert that appears after page load, render the live region first and populate it a tick later — otherwise many screen readers announce nothing.
- Consolidate related conditions into one alert with a list. Three separate warnings about the same domain is three times the noise for the same information.
- Give dismissals a lifetime. "Do not show again" belongs in preferences; a session dismissal that reappears tomorrow is usually the right default.
- An alert inserted at the top of a page shifts everything below it. Reserve its space or lay it over the page. Animating its height still moves everything below.
- Do not poll for conditions on an interval just to keep an alert current. Push the state change and re-render once.
- A live region that re-renders on every keystroke floods the screen-reader queue. Debounce anything driven by input.
