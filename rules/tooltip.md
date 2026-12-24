# Tooltip

A short label on hover or focus. Text only, never interactive, and never the only place information exists.

Also called: Hint, Title Tip, Label Tip.

## Sizes

| Size | Height | Padding | Radius | Gap | Type | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tooltip | 26px single line | 6px 10px | 8px | — | 14px | 16rem | One or two lines. Three means it should be a Popover. |
| Offset | — | — | — | 6px | — | — | From the trigger, on every side. Clears the focus ring. |
| Viewport margin | — | — | — | 8px | — | — | Minimum distance from any viewport edge before flipping. |
| Shortcut | 18px | — | — | — | — | — | A Kbd on the inverted surface, at the trailing edge. |

## Parts

- **Surface** (Inverted, --ds-fg): Inverted rather than another elevated panel, so it never reads as a menu or a popover the user could click into.
- **Padding** (6px 10px): Tight. A tooltip that looks roomy looks clickable, and it is not.
- **Type** (14px, 1.4286 leading): One step below body. It is supplementary information and should not compete with the content behind it.
- **Max width** (16rem, ~2 lines): The ceiling is the point. Anything needing three lines is a Popover, and forcing the limit keeps the content honest.
- **Offset** (6px from the trigger): Enough to clear the trigger’s focus ring, close enough that the association is unambiguous.
- **Delay** (400ms, 0 once warm): The pointer crossing a toolbar must not trigger anything. Once one tooltip is open, the next appears instantly.
- **Shortcut** (Kbd, inverted, trailing): The most valuable optional content a tooltip can carry: it appears exactly when the user is reaching for the mouse instead.

## Do

- **Give the trigger its own accessible name.** A tooltip is not a name. The button needs aria-label regardless — the tooltip is the sighted-pointer version of that same information.
- **Show on focus as well as hover.** Otherwise the tooltip does not exist for keyboard users, who are exactly the audience for the shortcut it usually contains.
- **Put the keyboard shortcut in it.** The tooltip appears at the exact moment someone is about to use the mouse. That is the best possible time to tell them there is a faster way.
- **Explain a disabled control.** A disabled button with no reason is a dead end. Wrap it in a focusable span so the tooltip can still be reached, and say what would enable it.

## Don’t

- **Do not put interactive content in one.** A tooltip disappears when the pointer leaves the trigger, so the link inside it can never be reached. That panel is a Popover.
- **Do not hide required information.** Hover does not exist on touch. A constraint that only appears on hover is a constraint half your users will never see.
- **Do not write a paragraph.** It obscures the content behind it, it cannot be read at leisure because it vanishes, and it cannot be selected or copied.
- **Do not repeat a visible label.** A tooltip that says "Deploy" on a button labeled "Deploy" is pure noise, and it trains users that tooltips are not worth reading.

## Accessibility

- Inverted text on the tooltip surface must reach 4.5:1. The inverted pair is chosen for exactly this, in both themes.
- A Kbd inside a tooltip sits on an already-inverted surface — its own border and text must be re-derived, not reused from the light-surface version.
- A dotted underline on a text trigger owes 3:1; it is the only signal that the text has a tooltip at all.
- Key Tab: Focuses the trigger and shows the tooltip. Hover-only tooltips do not exist for keyboard users.
- Key Esc: Dismisses the tooltip while leaving focus on the trigger. Required by 1.4.13.
- Key Shift + Tab: Moves away and hides it. The tooltip is never itself focusable.
- `role="tooltip"` on The tooltip element: With an id referenced by the trigger.
- `aria-describedby` on The trigger: When the tooltip supplements an existing label. This is the normal case.
- `aria-labelledby` on The trigger: Only if the tooltip genuinely is the name — and even then, prefer a real aria-label so touch users get it too.
- `aria-hidden` on The tooltip when closed: Or remove it from the DOM. A hidden tooltip left in the accessibility tree is announced with no context.
- `tabindex="0"` on A wrapper around a disabled control: Disabled elements do not fire pointer or focus events, so the tooltip needs a reachable host.
- Focus: The tooltip never takes focus — it is a description, not a destination. WCAG 1.4.13 additionally requires it to be dismissible with Escape, to stay visible while the pointer moves onto it, and not to obscure the trigger.
- A tooltip is announced as part of the trigger’s description, not as a separate region. It should never interrupt.
- Never rely on a tooltip for the trigger’s name. An icon button with only a tooltip announces as "button" with no indication of what it does.
- Keep the content short. It is read out in full every time the trigger receives focus, so a paragraph becomes a paragraph re-read on every tab pass.
- Touch: Tooltips do not exist on touch — there is no hover. Do not attempt a long-press substitute: it conflicts with the platform’s own text-selection and context-menu gestures. Instead, ensure every tooltip’s content is available another way: a visible label, a description under the field, or a Popover behind an explicit help control.

## Notes

- Using the tooltip as the accessible name, leaving icon buttons anonymous for screen-reader and touch users.
- Hover-only, so keyboard users never see the shortcut it contains.
- Interactive content inside, which can never be reached before the tooltip closes.
- Required information hidden behind hover, which does not exist on touch.
- No Escape dismissal, failing WCAG 1.4.13.
- pointer-events left enabled, so the tooltip blocks the control it describes.
- Repeating a visible label, training users that tooltips are noise.
- A paragraph of text that cannot be selected, copied, or read at leisure.
- Use sentence case and no period. A tooltip is a label, not a sentence, and the period makes it read as truncated prose.
- Show the truncated text in full when a label is clipped — it is the one case where the tooltip and the label are legitimately the same string.
- Keep the tooltip out of the pointer’s path. Top placement is the default because bottom placement sits exactly where the cursor is heading.
- Do not animate position, only opacity and a 2px rise. A tooltip that slides between triggers draws far more attention than it deserves.
- Audit your tooltips periodically: if removing all of them would break the product, some of them were carrying content that belongs in the page.
- Render one tooltip element and re-point it, rather than mounting one per trigger. A table with two hundred icon buttons should not have two hundred hidden tooltips.
- Compute placement on open, not on every scroll frame. Anchoring math in a scroll listener is the usual cause of jank in dense tables.
- Clear the open timer on unmount. A tooltip that appears after its trigger has gone is a small but memorable bug.
- Skip the component entirely on coarse pointers — do not ship the listeners, the timers or the markup where hover does not exist.
