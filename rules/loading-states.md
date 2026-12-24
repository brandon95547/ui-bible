# Loading States

Six strategies, chosen by duration and by how much of the screen is changing. The best loading state is the one the user never sees.

## Choose by how long it takes

One ladder, from nothing to a job that runs on its own.

| Expected wait | Show | Say |
| --- | --- | --- |
| Under 0.2 seconds | Nothing. The result is the feedback. | Nothing |
| 0.2 to 1 second | The pressed button’s own spinner | Nothing |
| 1 to 3 seconds | A skeleton for a page or list, a spinner for one part | What is loading, by name |
| 3 to 10 seconds | A bar, measured if you can | How far along: 4 of 12 files |
| Over 10 seconds | A job that runs in the background | That they can leave, and how they will know |
| Longer than usual | The same, with a new line of text after about 8 seconds | That it is still working, and a way to cancel |

## Sizes

| Size | Height | Icon | Use |
| --- | --- | --- | --- |
| Inline | — | 12–14px | Inside a control, a table cell, or beside a label. |
| Control | — | 16px | Inside a button, replacing the label without changing the width. |
| Region | — | 20–24px | Centered in a card or a panel that has no known layout. |
| Page | Skeleton | — | Never a centered spinner on a full page — use a skeleton of the real layout. |
| Bar | 2px | — | Pinned to the top of a table or the page during a background refresh. |

## Parts

- **Delay before showing** (200ms): Most requests finish faster. Without the delay, every fast response produces a flash that reads as instability.
- **Indicator size** (13px, peripheral): Proportional to the region being updated. A 40px spinner over a single stat is louder than the change it describes.
- **Content opacity** (100%, not dimmed): Stale data is still useful data. Dimming it to 50% makes it unreadable while offering nothing in return.
- **Staleness label** ("Updated 4 minutes ago"): The honest version of a loading state: the user knows exactly how much to trust what they are reading.
- **Layout stability** (No dimension change): Nothing resizes between loading and loaded. Every pixel of shift is a chance the user clicks the wrong thing.
- **Minimum visible time** (~400ms once shown): If the indicator has appeared, hold it briefly. An indicator that vanishes in 50ms is a flicker.

## Do

- **Delay the indicator by 200ms.** Most requests resolve faster than that. The delay costs nothing on slow responses and removes the flash on fast ones, which is what makes an app feel stable.
- **Keep stale content on screen.** Four-minute-old numbers are far more useful than a spinner. Refresh underneath and say when the data was last updated.
- **Acknowledge in the control that was pressed.** The user is looking at the button. Feedback anywhere else costs a saccade, and feedback that changes the button’s width costs a mis-click.
- **Be optimistic when success is likely and cheap to undo.** Adding a tag, toggling a favorite, sending a message — show it immediately and reconcile after. The interface stops having a latency at all.
- **Hold the space for anything that arrives late.** Embeds, banners and slow panels push the page under a finger. Reserve a height from the first paint, and keep it if nothing comes. Aim for a layout shift score of 0.1 or less.
- **Name what is happening.** “Uploading 6 photos”, then “6 photos uploaded”. The words are the only part of a spinner that says anything.

## Don’t

- **Do not put a full-page spinner over a small change.** A modal loader for a 300ms filter change makes a fast application feel slow, and it removes the content the user was reading.
- **Do not replace content with a spinner on refresh.** The user loses their place and their data for the duration of a request that will almost certainly return the same thing.
- **Do not stack multiple indicators.** A page spinner, three card skeletons and a top progress bar for one request is three answers to one question, and it looks broken.
- **Do not let an indicator flicker.** A spinner that appears for 40ms is a visual glitch. Once shown, hold it for at least 400ms even if the response has already arrived.

## Accessibility

- A spinner is a meaningful graphic and must reach 3:1 against its background.
- Do not reduce content opacity below about 55% while loading — text at 40% opacity fails contrast and becomes genuinely unreadable.
- Key Tab: Must still work during loading. Disabling the whole page traps the user.
- Key Enter: A pending button must not re-submit. Disable it or guard the handler.
- Key Esc: Should cancel a cancellable request, where one exists.
- `aria-busy="true"` on The loading region: One flag on the container. Not on every skeleton block inside it.
- `aria-live="polite"` on A status region: Announce the transition once: "Loading projects", then "12 projects loaded".
- `aria-disabled` on A pending button: Prefer over disabled when the button must stay focusable and explain itself.
- `role="status"` on An inline spinner: With a visually hidden label. A bare spinning icon announces as nothing.
- `aria-hidden="true"` on Skeleton blocks: They are decorative placeholders, not content.
- Focus: Never move focus because something started or finished loading. If focus was in a filter field, it must still be there when results arrive — otherwise the user is thrown back to the top of the page mid-task.
- Announce the state change once at each end, not continuously. A live region that fires on every progress tick is unusable.
- A spinner with no text is silent. Pair it with a visually hidden "Loading" or an aria-label naming what is loading.
- Optimistic updates should be announced as provisional if they can fail: "Sending", then "Sent" or "Could not send".
- Touch: Do not block the whole screen with an overlay for a short wait. On mobile that removes scrolling entirely, and users interpret an unresponsive page as a crash.

## Notes

- Showing the indicator immediately, so every fast response flashes.
- Hiding it the instant the response lands, so the indicator flickers.
- Replacing content with a spinner on background refresh, losing the user’s place for no benefit.
- A full-page overlay for a small change, which makes a fast app feel slow.
- Moving focus when loading completes, throwing the user out of whatever they were typing.
- Prefetch on hover and on focus. For a link the user is about to click, the data is often already there by the time they click — no loading state needed at all.
- Measure p95, not the average. The loading state you think is rare is usually showing on a meaningful share of requests.
- For a slow endpoint you cannot fix, render the page shell and the navigation immediately and load only the data region. Perceived speed is mostly about the first paint.
- When a request exceeds about eight seconds, change the message rather than the indicator: "Still working — this is taking longer than usual" is far better than the same spinner.
- React Suspense with streaming SSR sends the shell first and the data as it resolves. It converts one long wait into several short ones.
- Do not render the loading tree and the content tree at once. Conditional rendering keeps the DOM small; hiding one with CSS pays for both.
- Debounce search-driven loading by 300ms and cancel in-flight requests with AbortController, or a slow early response can overwrite a fast later one.
- Cache aggressively with a short stale time. Most navigations in an application are back to somewhere the user has already been.

## Sources

- [Primer: loading](https://primer.style/product/ui-patterns/loading/)
- [Fluent: waiting](https://fluent2.microsoft.design/wait-ux)
- [web.dev: layout shift](https://web.dev/articles/optimize-cls)
