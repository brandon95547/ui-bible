# Accessibility

WCAG 2.2 AA is the floor, not the goal. These are the constraints every component in this Bible was designed from — not a checklist run at the end.

## Sizes

| Size | Height | Type | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- |
| Body text | — | ≥4.5:1 | — | — | Anything under 24px regular or 18.66px bold. |
| Large text | — | ≥3:1 | — | — | 24px+ regular or 18.66px+ bold: 18 and 14 POINT, not pixels. Do not design to the exception. |
| UI boundaries | — | ≥3:1 | — | — | Borders, icons and graphics that carry meaning. |
| Focus ring | — | ≥3:1 | — | — | Against both the element and the adjacent background. |
| Touch target | 44 × 44px | — | — | 44px | Our rule, with 8px of clear space. WCAG 2.2 AA asks for 24px; 44px is its AAA level. |
| Reflow | — | — | 320px | — | No horizontal scrolling at 320 CSS px, equal to 1280px at 400% zoom. |

## Parts

- **Accessible name** (Visible text > aria-labelledby > aria-label): Prefer the visible label. Voice-control users say what they see, so a mismatch between the visible text and the accessible name makes the control unusable for them.
- **Role** (Implicit from the element): A <button> is role="button" with no attributes. Adding the role explicitly is redundant; adding a different role usually breaks something.
- **State** (aria-checked, -expanded, -selected): Must update the instant the visual does. A stale state attribute is worse than none because it actively misinforms.
- **Value** (aria-valuenow / -valuemin / -valuemax): For sliders, progress bars and meters. Omit valuenow entirely for indeterminate progress rather than sending 0.
- **Description** (aria-describedby): Announced after the name and role. Correct for help text and validation messages; wrong for anything the user must have before acting.

## Do

- **Use the native element.** A <button> gives you focus, Enter, Space, form participation, the correct role and voice-control support in every browser, for free. Everything else is you reimplementing it.
- **Make the accessible name match the visible label.** WCAG 2.5.3. A voice-control user says "click Save"; if the aria-label is "Persist changes", nothing happens and there is no feedback explaining why.
- **Announce dynamic changes.** A screen-reader user does not see the row appear or the count change. An aria-live region is what makes an asynchronous update perceivable rather than silent.
- **Write errors that say what to do.** Naming the problem is half the job; showing a valid example is the other half. "Invalid input" is a dead end, and it is the most common error string in software.
- **Make every scrolling box reachable.** Give it tabindex="0", a role, a name and a focus outline. Without them a keyboard cannot scroll it.
- **Answer requests for more contrast.** Under prefers-contrast: more, strengthen muted text and borders. Under prefers-reduced-transparency, replace blur with a solid surface.

## Don’t

- **Do not remove the focus outline.** It is the only way a keyboard user knows where they are. If it clashes with the design, restyle it — :focus-visible already hides it from mouse users.
- **Do not use a placeholder as a label.** It disappears the moment the user types, so anyone who is interrupted loses the field’s identity. It also usually fails contrast, and screen-reader support for it is inconsistent.
- **Do not convey state with color alone.** Roughly 300 million people cannot reliably distinguish red from green. Add an icon, a word, or a pattern — the grayscale test is the check.
- **Do not trap focus outside a modal.** Tabbing out of a dialog into a page the user cannot see is completely disorienting. Trap inside modals; never trap anywhere else.
- **Do not use arrow keys as the answer to dragging.** They serve the keyboard. Someone with a mouse or a finger who cannot drag needs a click: the track, a button or a field.

## Accessibility

- Body text 4.5:1. Large text and UI boundaries 3:1. Focus rings 3:1 against both neighbors.
- Alpha fills must be composited against their real background before measuring.
- Disabled controls are exempt — which is exactly why disabling is not an accessibility fix.
- Turn on Inspector Mode in this app and hover any text to see the live ratio.
- Key Tab: Every interactive element, in DOM order, with a visible ring.
- Key Enter / Space: Activate. Enter also submits from inside a form field.
- Key Arrows: Move within composite widgets. Tab moves between them, not inside them.
- Key Escape: Dismiss the topmost layer and return focus to its trigger.
- Key Home / End: First and last item in a collection.
- `aria-label` on Controls with no visible text: Icon buttons only. Never to override a visible label.
- `aria-labelledby` on Dialogs, regions, groups: Preferred over aria-label — it points at real, visible, translatable text.
- `aria-describedby` on Fields with help or errors: Announced after the name. Multiple ids are allowed and are read in order.
- `aria-live` on Async status regions: polite waits for a pause; assertive interrupts. Use assertive only for errors.
- `aria-expanded` on Disclosure triggers: Must be on the trigger, not the panel, and must update synchronously with the visual state.
- `aria-current` on The active nav item: page for navigation, step for wizards, true for anything else.
- `inert` on Background behind a modal: Removes an entire subtree from focus and from the accessibility tree in one attribute.
- Focus: One ring for the entire system, 2px solid at 2px offset, applied with :focus-visible. It must never be obscured by a sticky header — set scroll-padding-top on the scroll container (WCAG 2.4.11).
- Test with a real one. VoiceOver on macOS is Cmd+F5; NVDA on Windows is free. Thirty minutes of real use teaches more than any checklist.
- Headings are the primary navigation mechanism. Do not skip levels, and never style a paragraph to look like a heading.
- Landmarks — main, nav, aside, header, footer — let users jump between regions. A page of divs offers no way to skip anything.
- Announce only what changed. A live region that re-reads an entire table on every update is worse than silence.
- Touch: 44 × 44 CSS pixels minimum with 8px of clear space, achieved with a pseudo-element overlay on coarse pointers so desktop density is unaffected.

## Notes

- Using aria-label on a container, which overrides the accessible names of everything inside it.
- Putting role="button" on a div and adding a click handler, then forgetting tabindex and the Space key.
- aria-hidden="true" on a focusable element. The user can tab to something the screen reader claims does not exist.
- Positive tabindex values. They jump ahead of the natural order and break the page for everyone. Only 0 and −1 are ever correct.
- Announcing every state change as assertive, which interrupts the user mid-sentence and makes the app hostile to listen to.
- Unplug your mouse for an hour and use the product. It is the fastest accessibility audit that exists and it needs no tooling.
- Run axe DevTools in CI. Automated tools catch roughly 30–40% of issues, which is not everything but is the cheapest 40% you will ever get.
- Zoom to 400% and check that nothing scrolls horizontally. That is the actual WCAG reflow requirement and it fails more often than contrast does.
- Write the keyboard interaction into the ticket before writing the component. Retrofitting arrow-key navigation into a finished widget is always harder.
- A live region that updates on every keystroke floods the screen-reader queue. Debounce announcements to about 500ms.
- Very large accessibility trees slow screen readers down. Virtualize long lists and set aria-rowcount so the total is still announced.
- aria-hidden on a subtree is cheap; removing it from the DOM is cheaper. Prefer conditional rendering for anything genuinely absent.
- The inert attribute is more efficient than a JavaScript focus trap and handles pointer events too. Use it where support allows.

## Sources

- [W3C: WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C: target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [W3C: dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
- [web.dev: overflow](https://web.dev/learn/css/overflow)
