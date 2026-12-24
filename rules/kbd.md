# KBD

Rendering a physical key. Platform-correct glyphs, chord ordering, and never inventing a symbol.

Also called: Keycap, Shortcut, Hotkey, Key.

## Sizes

| Size | Height | Padding | Gap | Type | Min width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Default | 18px | 0 5px | — | 13px | 18px | In menus, tooltips and lists. |
| In prose | 1.35em | — | — | 0.85em | 1.35em | Sized relative to the surrounding text so it never disturbs the line height. |
| Large | 24px | — | — | 13px | 24px | A cheatsheet or a keyboard-shortcuts page, where the keys are the content. |
| Chord gap | — | — | 4px | — | — | Between caps. 6px to the surrounding text, marking the chord as one unit. |
| Column | — | — | — | — | 4rem | A right-aligned shortcut column in a menu, so chords of different lengths line up. |

## Parts

- **Height** (18–20px): Sized to sit on a 13px line without disturbing it. A keycap taller than its line makes prose leading visibly uneven.
- **Min width** (Equal to the height): So a single letter renders square and "Esc" renders wide. Without the minimum, "K" is a narrow sliver beside "Shift".
- **Padding** (0 5px, 1px vertical): Deliberately tight vertically. The horizontal padding does the visual work; vertical padding pushes the cap off the baseline.
- **Bottom border** (2px, sides 1px): The single detail that makes it read as a physical key. It is the cheapest skeuomorphism left in the system and it works.
- **Type** (12px, 500 weight): Sans, not monospace. Monospace means "these literal characters"; a key is a physical object, and the two must not be confused.
- **Chord gap** (4px between caps): Tight enough that a chord reads as one instruction. The gap to surrounding text is 6px, marking the chord as a unit.
- **Radius** (5px): Slightly less than a button at the same height. Keys are harder-edged objects than controls.

## Do

- **Render the platform’s own glyphs.** A Mac user reads ⌘ instantly and has to translate "Cmd". Detecting the platform once is a few lines and removes the translation entirely.
- **Give the chord one accessible name.** Three separate kbd elements announce as three unrelated keys. One label — "Command Shift D" — is what makes the shortcut comprehensible.
- **Use the printed modifier order.** Control, Option, Shift, Command on macOS; Ctrl, Alt, Shift on Windows. It is the order on every OS menu, and reversing it makes a familiar shortcut look wrong.
- **Show it where the action is.** Menus, tooltips and the command palette are where shortcuts get learned. A shortcuts page nobody opens teaches nobody anything.

## Don’t

- **Do not use monospace.** Monospace is a promise that these are the literal characters to type. A key is a physical object, and confusing the two undermines both conventions.
- **Do not invent symbols.** Only use glyphs the platform actually prints. A made-up symbol for a key the user has never seen is a puzzle in place of an instruction.
- **Do not show a shortcut that does not exist.** A rendered key that does nothing when pressed is worse than no hint — it teaches the user that the hints are unreliable.
- **Do not use one for a UI label.** A keycap tells the user to press a physical key. Wrapping a button’s name in one sends them looking at their keyboard for a control on screen.

## Accessibility

- The label owes 4.5:1 at 13px — small text has no exemption, and this is some of the smallest text in the system.
- The keycap border owes 3:1: it is what makes the element read as a key rather than as emphasized text.
- On an inverted surface such as a Tooltip, the cap needs its own border and fill values. Reusing the light-surface tokens produces an invisible key.
- In forced-colors mode the fill is dropped, so the border must be a real border rather than a box-shadow.
- Key Tab: Nothing — a KBD is never focusable. It describes a key; it is not one.
- `<kbd>` on Each key: The native element. It carries the semantics for free and is what assistive tech expects.
- `role="img" + aria-label` on A chord wrapper: "Command Shift D". Three kbd elements otherwise announce as three unrelated keys.
- `aria-hidden` on A "+" joiner: It is punctuation between caps, not something to read aloud.
- `aria-keyshortcuts` on The control the shortcut triggers: The real mechanism: it tells assistive tech what the shortcut is, independently of any visual keycap.
- Focus: A KBD is never in the focus order and never interactive. If a key hint is clickable — pressing it runs the action — that is a Button that happens to be styled as a key, and it needs a button’s semantics.
- Announce the chord as a phrase: "Command Shift D", not "Command, Shift, D" as three items.
- Spell out symbols. ⌘ read as an unknown glyph, or skipped entirely, is worse than "Command".
- Put aria-keyshortcuts on the control itself. That is what a screen-reader user actually queries; the visual keycap is for everyone else.
- Touch: A device with no keyboard has no use for a shortcut hint. Hide keycaps on coarse pointers — the ⌘K chip in a search field is pure noise on a phone, and it takes space from the placeholder that is doing the real work.

## Notes

- Monospace keycaps, confusing "press this key" with "type these characters".
- Rendering ⌘ to Windows users, or "Cmd" to Mac users.
- Three kbd elements with no wrapper, announcing as three unrelated keys.
- Fixed pixel sizing, so caps do not scale with the user’s text size.
- Light-surface colors reused inside a Tooltip, producing an invisible key.
- Showing a shortcut that is not actually bound.
- Wrapping a UI label in a keycap, sending users to look at their keyboard.
- A box-shadow instead of a border, so the cap vanishes in forced-colors mode.
- Define each shortcut once, with both platform forms, and derive every rendering from it. Two hand-maintained lists will disagree within a month.
- Right-align the shortcut column in menus and give it a minimum width, so chords of different lengths line up down the list.
- Use ↵ for Enter and ⌫ for Backspace on macOS, but spell them out on Windows — the symbols are not printed on those keyboards.
- Hide key hints entirely on touch. A ⌘K chip on a phone is noise taking space from the placeholder that is doing the real work.
- If a shortcut is user-configurable, render the current binding rather than the default. A hint that no longer matches is worse than none.
- Detect the platform once at module load and store the result. Reading navigator on every render is wasteful and, in some browsers, deprecated.
- Render keycaps as text, not as images or generated SVG. Text scales with the user’s font size, which 1.4.4 requires.
- Size the cap in em rather than px so it tracks the surrounding type. A fixed 18px cap inside 20px prose looks like a rendering error.
