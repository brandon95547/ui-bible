# Dialog

A modal interrupts everything. That cost is only worth paying when the user genuinely cannot continue without deciding — which is far rarer than most products assume.

Also called: Modal, Popup, Alert Dialog, Confirm, Lightbox.

## How hard to make a delete

Match the friction to the damage.

| If it is | Do this |
| --- | --- |
| Easy to undo | Delete at once, with Undo. |
| Hard to undo, or several things | Ask first. Name what goes, and what goes with it. |
| Large, or it takes other things with it | Ask them to type its name. |
| Finished | Return to the list, say it is gone, and put focus on the next item. |

## Sizes

| Size | Height | Padding | Radius | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Small | — | 24px | 20px | 24rem | A yes/no decision with one sentence of context. |
| Medium | — | 24px | 20px | 32rem | The default. A short form or a confirmation with detail. |
| Large | — | 24px | 20px | 44rem | Content — a diff, a preview, a list of affected resources. |
| Extra large | — | 24px | 20px | 60rem | Rare. A picker or an editor that genuinely needs the width. |
| Fullscreen | — | 24px | 0 | 100vw | Mobile, or a sub-application with its own navigation. |
| Max height | min(44rem, 100dvh − 3rem) | — | — | — | Beyond this the body scrolls and the header and footer pin. |

## Parts

- **Max width** (24rem (sm) — 32rem (md)): Past about 60rem the eye has too far to travel between the title and the confirm button, and the dialog stops feeling like a single decision.
- **Radius** (20px · --radius-2xl): Larger than a card. A modal is the topmost surface in the system, and the softer corner is part of what places it there.
- **Scrim** (72% dark, 2px blur): The page behind should read as paused, not gone. A fully opaque scrim removes the context that told the user what they are confirming.
- **Elevation** (--shadow-e5): The highest level in the system. Combined with the scrim, it is unambiguous that nothing behind is available.
- **Padding** (24px horizontal): One step above a card, because the dialog is the only thing on screen and can afford the room.
- **Action order** (Cancel then primary): Right-aligned with the primary last, at the corner the eye exits from on desktop. On mobile, stack with the primary on top.

## Do

- **Label the button with the action.** "Delete service" tells the user what happens. "OK" forces them to re-read the dialog to reconstruct what they are agreeing to.
- **Make the confirmation proportional to the risk.** A second click becomes muscle memory within a week. Typing the resource name is a decision, and it is the standard for anything that destroys production data.
- **Pin the header and footer when the body scrolls.** A dialog whose action buttons scroll off the bottom is a dialog people abandon. The decision must always be reachable.
- **Block dismissal only when data would be lost.** Escape and scrim-click should almost always work. Turning them off is justified when the user has entered data, and almost never otherwise.

## Don’t

- **Do not confirm reversible actions.** Every unnecessary confirmation teaches the user to click through dialogs without reading, which is exactly what makes the important one fail.
- **Do not stack dialogs.** A dialog opening a dialog leaves the user with two Escape presses to escape and no idea which surface owns which action. Replace the content instead.
- **Do not put a long form in a dialog.** A twelve-field form in a modal is a page with the context removed and a scrollbar added. Users cannot reference the data behind the scrim, and mobile makes it worse.
- **Do not make the destructive action the default.** Do not autofocus Delete. A user pressing Enter out of habit should not destroy anything — focus the cancel action, or nothing.
- **Do not title it Error or Are you sure?.** Say what happened or what will happen: Delete 3 photos? The text below adds to the title and never repeats it.
- **Do not pin the header and footer in a very short window.** At 400% zoom or on a phone on its side, two pinned bars can cover everything between them. Let them scroll.

## Accessibility

- The scrim must make the background clearly inactive while leaving it recognizable. 72% in dark and 42% in light are the values we ship.
- The panel border must reach 3:1 against the scrim, or the dialog edge disappears in High Contrast Mode.
- The destructive action must not rely on color alone. Ours pairs red with an explicit verb and an icon.
- Key Tab: Cycles inside the dialog only. It never reaches the page behind.
- Key Shift + Tab: Cycles backward, wrapping from the first element to the last.
- Key Esc: Closes, unless data would be lost — then it prompts.
- Key Enter: Submits the form inside the dialog. Never bound to a destructive default.
- Key Focus on open: The first focusable element, or the panel itself if there is none.
- Key Focus on close: Returns to the element that opened it.
- `role="dialog" + aria-modal="true"` on The panel: aria-modal tells assistive tech that everything outside is unavailable.
- `aria-labelledby` on The panel: Points at the title, so the dialog announces with a name.
- `aria-describedby` on The panel: Points at the description, read after the title.
- `role="alertdialog"` on Destructive confirmations: Announced more assertively. Use it for anything irreversible.
- `inert` on The background: The modern way to make the rest of the page unreachable by focus and by assistive tech in one attribute.
- `aria-busy` on The panel while submitting: So the pending state is announced rather than only drawn.
- Focus: Trap on open, restore on close. Both halves matter — restoring focus to the trigger is what lets a keyboard user carry on from where they were rather than at the top of the page.
- Do not autofocus a destructive button. Focus the first field, the cancel action, or the panel.
- Announce the consequence in the description, not only in the title. "This cannot be undone" is the part that matters.
- A dialog opened by a keyboard shortcut with no visible trigger still needs a focus-restore target — remember what had focus before it opened.
- Touch: On phones, use fullscreen or a bottom sheet rather than a centered dialog. A centered modal wastes the margins and puts the actions out of thumb reach. Body scroll is locked with scrollbar compensation so the page does not shift.

## Notes

- No focus trap, so Tab walks into a page the user cannot see.
- Not restoring focus on close, dropping the keyboard user back at the top of the document.
- Stacking dialogs, leaving two Escape presses between the user and the page.
- Autofocusing the destructive action, so Enter deletes.
- Forgetting to lock body scroll, so the page behind scrolls under the scrim.
- A dialog with no accessible name, which announces as "dialog" and nothing else.
- Count the dialogs in your product and ask of each one: what breaks if this just happens with an Undo? Most of them survive the question, and the product gets faster.
- Autofocus the first input in a form dialog, and nothing at all in a destructive one. Enter should never delete something by accident.
- A wizard in a dialog needs a visible step indicator and a working Back. Without both, users abandon at step two because they cannot tell how much is left.
- On mobile, prefer a fullscreen dialog or a bottom sheet. A centered modal on a 375px screen has no margins to spare and puts the buttons out of thumb reach.
- Render in a portal at the body. Inside a transformed ancestor, position: fixed silently stops being fixed and the dialog is clipped.
- Do not mount the dialog until it opens. A page with twelve dialogs mounted and hidden pays for all twelve on every render.
- Lock body scroll with scrollbar-width compensation, or the page shifts horizontally the moment the dialog opens.
- The native <dialog> element uses the browser top layer, which sidesteps z-index entirely and is measurably cheaper than a portal plus a manual scrim.

## Sources

- [Apple: alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)
- [Carbon: common actions](https://carbondesignsystem.com/patterns/common-actions/)
