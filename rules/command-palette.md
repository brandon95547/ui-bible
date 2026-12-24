# Command Palette

Keyboard-first search across every action and destination in the product. For the people who use it, it stops being a feature and becomes the interface.

Also called: Quick Open, Spotlight, Omnibox, Launcher, Cmd+K.

## Sizes

| Size | Height | Padding | Radius | Gap | Type | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Panel | — | — | 20px | — | — | 36rem | — | Capped to the viewport with 16px of margin on small screens. |
| Input | 48px | 0 14px | — | — | 16px | — | — | The only input on screen; sized to be looked at, not filled in carefully. |
| List | max 24rem | — | — | — | — | — | — | About eight rows. Fixed height so the panel never resizes as results narrow. |
| Row | 32px | 0 8px | — | 10px | 15px | — | 44px on coarse pointers | Dense. Two-line rows go to 44px and cut the visible count to five. |
| Section header | 24px | — | — | — | 13px uppercase | — | — | Quiet. It is a divider with a name, not a destination. |
| Footer | 32px | — | — | — | 13px | — | — | The keyboard legend. Drop it on touch, where there is no keyboard to legend. |

## Parts

- **Panel width** (36rem, capped to viewport): Wide enough for a command plus a hint plus a shortcut without truncation, narrow enough that the list is scanned in one vertical column rather than swept across.
- **Vertical position** (12vh from the top): Not centered. The list grows downward, and a vertically centered panel jumps as results change — the single most disorienting thing a palette can do.
- **Input height** (48px, body-lg): Larger than a form field. It is the only input on screen and it is the thing the user is looking at when the panel appears.
- **List height** (max 24rem, ~8 rows): Fixed so the panel never changes height as results narrow. A panel that resizes on every keystroke makes the row under the pointer move.
- **Row height** (32px, 10px padding): Dense, because this list is scanned rather than acted on individually, and because eight visible rows is worth more than six comfortable ones.
- **Active row** (Accent tint, no border): Only one row is ever active, and it moves with the arrow keys. A hover highlight must set the same active row, never draw a second one.
- **Footer** (32px, caption): The keyboard legend. It looks like decoration and it is the reason people learn the arrow-and-Enter model in the first session.
- **Backdrop** (Scrim + 2px blur): The page is paused, not gone. The blur is what keeps the palette feeling layered over the work rather than replacing it.

## Do

- **Keep focus in the input the whole time.** The user must be able to keep typing while the highlight moves. Move DOM focus into the list and every keystroke after the first arrow press goes to the wrong element.
- **Open onto recents, not a blank list.** The empty state is where users learn what the palette can do. Recents plus the top few actions gives them something to press before they know what to type.
- **Match on a subsequence, not a prefix.** "dtp" should find "Deploy to production". Prefix matching forces the user to remember how the command starts, which is the recall problem the palette exists to remove.
- **Show the shortcut next to the command.** The palette should teach itself out of a job for frequent actions. A user who learns ⌘⇧D from the row they just ran is a user you made faster.

## Don’t

- **Do not run destructive commands on Enter.** The palette is used at speed, with the highlight often one row from where the user thinks it is. Anything irreversible must open a confirmation instead of executing.
- **Do not let the panel resize as results narrow.** A panel that shrinks from eight rows to two moves everything under the pointer mid-click. Fix the list height and scroll inside it.
- **Do not make the palette the only path.** It is an accelerator. A feature reachable only by typing its name is a feature nobody who did not already know about it will ever find.
- **Do not guess for the user on no results.** "Did you mean Delete project?" one Enter away from running is a trap. State the failure plainly and let them retype.

## Accessibility

- The active row must be distinguishable from idle rows by more than a faint tint — at small row heights a 6% wash is invisible on a laptop screen in daylight.
- Section headers may be quiet but are still content and owe 4.5:1.
- A destructive row must not rely on red alone. The icon carries the second signal.
- The keyboard legend in the footer is content — it is the documentation for the component — and owes full text contrast.
- Key ⌘K / ⌃K: Opens and closes. Also bind "/" when no input is focused, which is the other convention users arrive with.
- Key ↑ / ↓: Moves the active row, wrapping at both ends. Focus does not move.
- Key Enter: Runs the active command. Destructive commands open a confirmation instead.
- Key Esc: Closes and returns focus to wherever it was before opening.
- Key Tab: Nothing inside the palette. There is one focusable element, so there is nowhere to tab to.
- Key Home / End: Jumps to the first or last result.
- `role="combobox"` on The input: With aria-expanded and aria-controls pointing at the list. This is the pattern; a plain input with a div of results announces nothing.
- `aria-activedescendant` on The input: The id of the active row. This is what moves the screen-reader cursor without moving DOM focus.
- `role="listbox" / "option"` on The list and its rows: With aria-selected on the active row. Section headers must be outside the option elements or they are announced as results.
- `role="dialog" aria-modal="true"` on The panel: It traps interaction with the page behind it, so it owes the modal contract — including inert content behind.
- `aria-live="polite"` on A result count: "9 of 24 commands" after typing stops. Without it a screen-reader user has no idea whether their query matched anything.
- Focus: Focus enters the input on open and never leaves it. On close it returns to the element that was focused before — not to the body, and not to the trigger if the palette was opened by shortcut from somewhere else. Running a command that navigates should move focus to the new view’s heading.
- Announce the result count after typing settles, debounced by about 300ms. Announcing on every keystroke is unusable.
- Each row should announce its section: "Actions, Deploy to production, has shortcut Command Shift D".
- The palette is modal, so content behind it must be inert. A screen-reader user who can arrow into the page underneath has no way to tell the palette is still open.
- Touch: A command palette is a keyboard accelerator, and on touch it is mostly ceremony. If you ship it there, drop the keyboard legend, grow rows to 44px, and accept that the on-screen keyboard will cover half the results — which is the real reason the pattern does not belong on a phone.

## Notes

- Moving DOM focus into the list, so typing after the first arrow key goes nowhere.
- Prefix-only matching, which forces the user to recall how the command starts.
- A blank empty state that teaches nothing about what the palette can do.
- A panel that resizes as results narrow, moving the row under the pointer.
- Running destructive commands directly on Enter.
- Section headers marked up as options, so the screen reader announces "Actions" as a runnable result.
- Vertically centering the panel, so it jumps every time the result count changes.
- Lead every command with its verb. Users type the action, and "Deploy to production" sorts and matches far better than "Production deployment".
- Give commands hidden keyword synonyms. Half your users will type "remove" for the command you called "Delete".
- Weight recents heavily in the ranking. What someone did five minutes ago is the best available predictor of what they want now.
- Scope the palette when it is opened from inside a context — a palette opened in a document should offer that document’s commands first.
- Advertise the shortcut in the header search box. A palette nobody knows about has no users, and the ⌘K chip in a fake search field is how everyone learns.
- Debounce the announced result count, not the filtering. Filtering must feel instant; announcing on every keystroke is what makes it unusable with a screen reader.
- Pre-index commands once at registration rather than lowercasing every label on every keystroke. With 300 commands that difference is visible.
- Virtualize past roughly 100 visible rows — though a palette that regularly shows 100 rows needs better ranking, not a virtualizer.
- Mount the panel only when open. A permanently mounted palette holding a focus trap and a keydown listener is a subtle source of interference across the app.
