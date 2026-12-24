# Desktop Patterns

What a large screen, a precise pointer and a keyboard make possible — and the accessibility debt each of them quietly runs up.

## Sizes

| Size | Height | Padding | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Master pane | — | — | 20rem | 28rem | — | Fixed. Does not flex with the window. |
| Row, comfortable | 56px | 10px 12px | — | — | — | Sender, subject, preview. |
| Row, compact | 36px | 6px 10px | — | — | — | Sender and subject. Same type size. |
| Divider | — | — | 1px | — | 9px | Mark and target are different. |
| Palette | max 60vh | — | — | 36rem | — | Centered, ~20% from the top. |
| Palette row | 36px | 6px 8px | — | — | — | Icon, label, shortcut. |
| Split minimum | — | — | 22% | 78% | — | Clamp the drag. A 3% pane is a bug the user cannot undo. |
| Icon button | 24px (xs) | — | — | — | 32px | Hover actions. Smaller than touch, because it is not touch. |

## Parts

- **Master pane** (20–28rem): Below 20rem the rows truncate into uselessness; above 28rem the detail starts to suffer. It is a fixed width, not a fraction, so it does not move when the window resizes.
- **Row** (56px comfortable / 36px compact): Compact removes the preview line and the padding. It never shrinks the type — that is how density becomes an accessibility failure.
- **Selection** (tinted row, not a border): A background carries further in peripheral vision than an outline, which matters when the eye is on the detail pane and the list is only being tracked.
- **Focus ring** (on the list, not the row): The list is one tab stop with roving selection inside it. Fifty rows as fifty tab stops is what makes a queue unusable by keyboard.
- **Hover actions** (revealed on hover and focus-within): Both, always, and only in dense tools people use every day. An admin table shows its actions all the time. Hover alone hides them from keyboard users and from touch entirely.
- **Divider** (1px mark, 9px target): The visible line and the hit area are different sizes. A 1px grab target is a Fitts’s law problem you can fix for free.
- **Detail header** (sticky, 48px): The actions for the selected item stay visible while its body scrolls. They are also the permanent home of whatever the hover actions duplicate.
- **Detail well** (independent scroll): Two scroll contexts, not one. Scrolling the detail must never move the list — losing your place in the queue is the failure this layout exists to prevent.

## Do

- **Keep focus in the list while selection moves.** Arrow-keying a queue only works if focus stays put. Moving focus into the detail on every selection means the user must Tab back for every single item.
- **Reveal on hover and focus-within.** Hover-only actions do not exist for keyboard users. One extra selector makes the same row work for everyone.
- **Give the 1px divider a 9px target.** Fitts’s law: a one-pixel target costs real time to acquire and misses often. The mark should be thin; the thing you have to hit should not be.
- **Show the shortcut next to the command.** The palette is where people go before they know the shortcut. Printing it beside the result turns every use into a lesson, and users graduate to the faster path on their own.
- **Bind the shortcut sheet to ?.** It is the shared convention, and it is the only way most people discover that shortcuts exist at all.
- **Remember the pane size.** Someone who dragged the divider meant it. Resetting on reload asks them to do it again every session, which reads as the product forgetting.
- **Name what Undo will undo.** “Undo move”, not “Undo”. Bring the result into view, and treat a run of tiny changes as one step.
- **Keep the open item when the window changes.** Narrowing keeps the item and hides the list. Widening brings the list back with that item marked.

## Don’t

- **Do not hide actions behind hover alone.** A keyboard user cannot hover, a touch user cannot hover, and nobody discovers a control they have never seen. It is a WCAG failure as well as a usability one.
- **Do not make the palette the only way to do something.** It is an accelerator layered over navigation, not a replacement for it. A command reachable only by typing its name is a command most users will never find.
- **Do not shrink type for density.** Compact is about padding. Dropping to 11px body text to fit two more rows fails contrast at a glance and hurts precisely the people who use the screen most.
- **Do not let the detail pane move the list.** Scrolling, loading or acting in the detail must leave the queue untouched. Losing your place is the exact failure master–detail exists to prevent.
- **Do not override browser shortcuts.** ⌘W, ⌘T, ⌘L and ⌘F belong to the browser. Taking ⌘F for your own search is the most common version, and it breaks a reflex nobody will unlearn for you.
- **Do not split a pane below about 22%.** A pane dragged to nothing is a state users reach by accident and cannot easily undo. Clamp the range, and offer a double-click reset.

## Accessibility

- A selected row must be distinguishable from a hovered one, and both from neither. Three background steps that survive a grayscale screenshot.
- The divider needs 3:1 against both panes, which is harder than it sounds when one pane is a surface and the other is the canvas.
- Compact density must not reduce contrast. Smaller padding is fine; lighter text to "balance" it is the failure that follows.
- Key ↑ ↓ or J K: Moves selection within the list. The list is one tab stop, not one per row.
- Key Enter: Acts on the selection — opens it, or moves focus into the detail deliberately.
- Key Tab: Leaves the list for the next region. It does not walk the rows.
- Key ⌘K or /: Opens the palette or focuses search. One of these should always work.
- Key ?: Shows the shortcut sheet.
- Key ← → on the divider: Resizes in steps once the separator has focus.
- Key Escape: Closes the palette and returns focus where it was.
- `role="listbox" / role="option"` on The master list: With aria-selected and roving tabindex. This is what makes fifty rows a single tab stop with an internal cursor.
- `aria-activedescendant` on The list: Lets the list keep DOM focus while the selection moves — the mechanism behind "selection moves, focus does not".
- `role="separator"` on The divider: With aria-orientation, aria-valuenow, aria-valuemin and aria-valuemax, plus tabindex so it can actually be reached.
- `role="dialog"` on The command palette: Modal, labeled, focus-trapped. The input is a combobox with aria-controls pointing at the results list.
- `aria-live="polite"` on The palette result count: "6 results" as the query narrows. Without it a screen-reader user is typing into silence.
- `Single-key shortcuts` on J, K, E, S: WCAG 2.1.4: they must be disableable, remappable, or active only on focus — and they must never fire while a text field has focus.
- Focus: The list holds focus while selection moves through it via aria-activedescendant. Focus enters the detail only on a deliberate act. The palette traps focus while open and returns it exactly where it was on close. Nothing here may remove a focus ring — on a keyboard-first screen the ring is the cursor.
- A row announces as "Grace Hopper, p95 back under 300ms, unread, selected, 1 of 4". Position in the set matters when someone is working a queue.
- Announce the detail change politely when selection moves, or a screen-reader user gets no confirmation that anything happened.
- Hover-revealed actions must be in the tab order when the row has focus. If they only appear on :hover they are unreachable, which is a plain 2.1.1 failure.
- The palette needs its result count in a live region, and each result needs its shortcut in its accessible name — not only in a visual Kbd.
- Single-key shortcuts must not fire while a text input has focus. Typing "e" into a search box must never archive anything.
- Touch: These patterns assume a precise pointer. Under `(hover: none)`, hover-revealed actions must be permanently visible or moved into a menu, the divider becomes a fixed layout, and master–detail becomes list-then-page. Do not ship a 9px drag target to a touchscreen — check the pointer, not the width.

## Notes

- Focus jumping into the detail on every selection change, so arrow-keying a queue is impossible.
- Hover-only row actions, invisible to keyboard and touch alike.
- Type shrunk in the name of density.
- A command palette holding actions that exist nowhere else.
- Overriding ⌘F, ⌘W or ⌘T and breaking a browser reflex.
- Single-key shortcuts firing while the user types in a search box.
- Pane sizes and density resetting on every reload.
- A 1px drag target with no larger hit area.
- Pick one shortcut scheme and hold it. J/K from Vim and arrow keys can coexist; two conflicting schemes in one product cannot.
- Show the shortcut everywhere the action appears — in the menu, in the tooltip, in the palette. Repetition is how people learn them without reading anything.
- Persist density and pane sizes per user, per view. A setting that resets is worse than no setting, because the user has to keep re-making the decision.
- Right-click menus are a genuine desktop affordance, but never the only route. Every item in one belongs somewhere clickable too.
- Let the palette search content as well as commands. "Go to Postmortem draft" is what people actually want, more often than any verb.
- Preserve selection across a refresh. Coming back to a queue and finding the cursor at the top is a small betrayal that happens every day.
- Virtualize the master list past a few hundred rows, and keep the selected row rendered even when it scrolls out — otherwise the detail flickers as the list moves.
- Debounce the detail fetch on rapid arrow-keying. Someone holding ↓ should not fire forty requests on the way past.
- Prefetch the next and previous items in the queue. In a triage workflow the user goes one way, and it is nearly free to be ready.
- Drive the split drag with a CSS custom property and update it in a pointermove handler, not React state. Re-rendering both panes per frame is what makes a divider feel gluey.
- Build the palette index once and search it in memory. Anything that hits the network on every keystroke feels slower than the menu it replaced.

## Sources

- [Apple: undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)
- [Android: canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)
