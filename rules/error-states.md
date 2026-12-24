# Error States

Five levels, from a single field to a whole system. Every one of them has to answer the same three questions: what happened, whose fault it is, and what to do now.

## Sizes

| Size | Padding | Radius | Type | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Field | 4px 0 | — | 13px | — | Inline, below the input, with an icon and aria-describedby. |
| Form summary | 14px | 12px | — | 68ch | Top of the form, focusable, one link per invalid field. |
| Section | 40px 24px | — | — | 24rem | Inside the failed region only. The rest of the page keeps working. |
| Page | 64px 32px | — | — | 28rem | Full route failure. Primary retry plus a route out plus a reference. |
| System banner | 14px | — | — | full | App shell, above the content, persistent until resolved. |

## Parts

- **Icon** (Danger-tinted container): Tinted, not solid. It signals severity without turning the whole screen into an emergency.
- **Title** (Plain language, no codes): "Something went wrong on our end", not "HTTP 500". The code belongs in the reference line, not the headline.
- **Attribution** ("Nothing you did caused it"): When the fault is ours, saying so measurably reduces frustration and support contact. When it is not, do not imply that it is.
- **Primary action** (Retry, not "OK"): The action that has the best chance of resolving it. "OK" acknowledges a failure without doing anything about it.
- **Escape route** (Secondary, always present): If the retry keeps failing, the user needs somewhere to go. An error page with one button that does not work is a trap.
- **Reference** (Monospace, copyable): Selectable and with a copy button. A support reference the user has to transcribe from a screenshot is a reference nobody uses.

## Do

- **Say what happened in plain language.** A status code is a fact about the protocol, not about the user’s situation. "The connection dropped after 8 seconds" is something a person can act on.
- **Preserve the user’s work.** A failed submit that clears the form converts a five-second retry into ten minutes of retyping — and it is the single fastest way to lose a user permanently.
- **Give a copyable reference.** Support needs the identifier. A reference the user has to transcribe from a screenshot is a reference that arrives wrong, or not at all.
- **Retry automatically before asking.** Most transient failures resolve on the second attempt. Two silent retries with backoff removes the error from the user’s experience entirely.
- **Offer another way after the third try.** The same error three times means the form is at fault, not the person. Link to help, and offer the likely fix as a button.

## Don’t

- **Do not show a stack trace.** It is unreadable to almost everyone, it leaks implementation detail, and it makes the product look broken rather than resilient. Log it; do not render it.
- **Do not blame the user.** "Invalid input" and "You did something wrong" put the user on the defensive for a problem the interface allowed to happen. Describe the requirement instead.
- **Do not blank the page for one failed request.** Three of four widgets loaded fine. Replacing the whole dashboard with an error page throws away working content and hides which part actually failed.
- **Do not offer a retry that cannot work.** A 403 will still be a 403 on the second attempt. Offering Retry for a permissions failure wastes the user’s time and hides the real action, which is to request access.

## Accessibility

- Error text on a tinted fill uses --ds-danger-text, the pair certified at 4.5:1. The solid danger color there lands around 3:1 and fails.
- Never signal an error with a red border alone. The border plus an icon plus a message is the minimum.
- A red field border must reach 3:1 against the surface — it is a meaningful boundary under WCAG 1.4.11.
- Key Tab: Reaches the retry and escape actions. Error text itself is not focusable.
- Key Enter: Activates the focused recovery action.
- Key Focus on submit failure: Move focus to the error summary, or to the first invalid field.
- `role="alert"` on Error messages: Interrupts. Correct here and almost nowhere else.
- `aria-invalid="true"` on The failing input: Announced on focus. Remove it as soon as the value becomes valid.
- `aria-describedby` on The input: Points at the error message so it is read with the field.
- `aria-errormessage` on The input: Newer and more precise than describedby for errors, though support is still uneven — use both.
- `tabIndex={-1}` on The error summary: Lets you move focus to it programmatically after a failed submit.
- `aria-live="assertive"` on A system banner: For an outage that appears while the user is working.
- Focus: On submit failure, move focus to the error summary and announce the count. Leaving focus on the submit button means a keyboard user has no idea anything happened.
- Announce the number of errors, not just that there was one: "3 fields need attention" tells the user how much work is ahead.
- Each field error must be reachable from the summary as a link. Hunting through a twenty-field form for the invalid one is a real barrier.
- Do not announce a failure repeatedly on every keystroke while the user is fixing it. Clear the error on input and re-validate on blur.
- Touch: Recovery actions must be at least 44px and should be the largest thing on an error screen. On mobile, put Retry above the escape route rather than beside it.

## Notes

- Clearing the form on submit failure, turning a five-second retry into ten minutes of retyping.
- Rendering the raw error message from the API, which is written for developers and often leaks internals.
- Offering Retry for a 403 or a 404, neither of which will change on a second attempt.
- One root-level error boundary, so any component failure blanks the entire application.
- Leaving focus on the submit button after a failed submit, so keyboard users are not told anything happened.
- Write the error copy at the same time as the happy path. Errors written afterward are always generic, because by then nobody remembers what could go wrong.
- Include a timestamp on page-level errors. Support can correlate it with logs far faster than they can from a description.
- For offline, keep the app usable read-only and queue the writes. "You are offline, changes will sync" is a much better product than a modal that blocks everything.
- Distinguish "failed" from "stale". A chart showing four-minute-old data with a warning is more useful than an empty box.
- How to word an error is on Writing. Which kind of message to use is on Choosing a Component.
- Error boundaries should wrap regions, not the app. One boundary at the root turns every component failure into a white screen.
- Cap retries and use exponential backoff. An aggressive retry loop against a struggling service is how a partial outage becomes a full one.
- Do not re-render the whole page on error. Keep the failed region isolated so the rest of the tree is untouched.
- Log errors with a sampled rate in production. A failing component in a virtualized list can otherwise emit thousands of identical reports per second.

## Sources

- [Nielsen Norman: error messages](https://www.nngroup.com/articles/error-message-guidelines/)
