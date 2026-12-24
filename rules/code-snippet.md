# Code Snippet

Read-only code with a copy affordance that confirms it copied. Inline, single-line and multi-line — plus the copy button everywhere else a value has to be transcribed.

Also called: Copy to Clipboard, Copy Button, Code Block, Pre.

## Sizes

| Size | Height | Padding | Radius | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Inline | Line height | 2px 6px | 4px | 0.9em | — | — | Inside a sentence. Sized relative to the surrounding text so it never breaks the line rhythm. |
| Single line | 36px | 0 4px 0 10px | 8px | 13px | — | — | A value to take away: a command, a key, an ID. Scrolls horizontally rather than wrapping. |
| Multi-line | Max 24rem, then scrolls | 14px | 12px | 13px | — | — | Something to run or paste. About 24 lines before the block starts dominating the page. |
| Copy control | 28px | — | — | — | — | 44px on coarse pointers | Fixed size at every container size — it is a target, not a decoration. |
| Gutter | — | — | — | 11px | 2.5rem | — | Right-aligned numbers, unselectable, never part of the copied string. |

## Parts

- **Type** (13px / 1.55 monospace): One step below body copy — monospace runs optically larger at the same nominal size. The 1.55 leading is looser than prose because code is scanned vertically as columns.
- **Surface** (--ds-surface-inset): A well, not a raised card. Code is content set into the page, and the inset reads as "this is a different kind of text" without needing a heavy border.
- **Padding** (14px, 12px with numbers): Reduced on the left when line numbers are present, since the gutter already provides the inset.
- **Line numbers** (11px, disabled tone, user-select: none): Deliberately unselectable. Numbers landing on the clipboard is the single most common bug in this component.
- **Copy control** (28px, top-right, 8px inset): Top-right because that is where the eye leaves a left-aligned block. Always visible on touch; may fade in on hover on fine pointers, never on touch where there is no hover.
- **Confirmation** (Tick for 1.6s + aria-live): Long enough to be noticed after the eye returns from the paste target, short enough that a second copy still reads as a new event.
- **Max height** (24rem, then scrolls): About 24 lines. Past that the block dominates the page and the reader has lost the context it was illustrating.

## Do

- **Copy from the source, never from the DOM.** Reading innerText drags in line numbers, the shell prompt, and whatever the highlighter injected. The user pastes something that will not run and has no idea why.
- **Confirm in two channels.** The tick is for the eye; the aria-live announcement is for everyone else. A silent success is indistinguishable from a failure, and users press again until they paste to check.
- **Let secrets be copied while masked.** Revealing a key to copy it shows it to the room and to any screen share. The clipboard does not need the pixels.
- **Keep the copy control visible on touch.** A control that appears on hover does not exist on a phone, which is exactly where selecting text by hand is hardest.

## Don’t

- **Do not include the prompt in the copied string.** Pasting "$ npm install" into a shell fails with "command not found: $". The prompt is a hint that this is a command, and hints are aria-hidden decoration.
- **Do not use monospace for emphasis.** Monospace is a promise that these are the literal characters to type. Using it to make a word look technical trains readers to ignore that promise.
- **Do not wrap long command lines.** A wrapped shell command hides where the real line breaks are, and a copied fragment with an invented newline is a command that fails in a confusing way. Scroll instead.
- **Do not paste 300 lines into a panel.** Past about 24 lines the block stops illustrating and starts being the page. Show the ten lines that matter and link to the file.

## Accessibility

- Every syntax color must reach 4.5:1 against the inset surface, in both themes. Highlight themes ported from an editor almost never do — comments are the usual failure.
- Comments are the one token allowed to sit at the bottom of the range, and they still owe 4.5:1. They are content, not chrome.
- The line-number gutter is non-content and may use the disabled tone. Nothing a user needs to read may.
- The copied tick must not be the only signal of success — color alone fails for the 8% who cannot distinguish it from the idle glyph.
- Key Tab: Reaches the copy control. It is a real button, never a click handler on a div.
- Key Enter / Space: Copies and fires the confirmation.
- Key Tab: Reaches a scrollable block itself, which must carry tabindex="0" so a keyboard user can scroll it.
- Key ← / → / Home / End: Scrolls a focused overflowing block horizontally.
- Key ⌘A / ⌃A: Inside a focused block, selects the code — and must select the code only, not the gutter.
- `role="status"` on A visually hidden live region: Announces "Copied". Without it the confirmation is purely visual and the interaction has no feedback at all for a screen-reader user.
- `aria-label` on The copy button: Names the value: "Copy API key", not "Copy". A page with six copy buttons otherwise has six identical controls.
- `tabindex="0"` on A scrollable block: Required by 2.1.1 — a region that scrolls must be reachable by keyboard.
- `aria-label` on The scrollable block: Names what the code is, so the region announces as "Deployment example, code" rather than as an anonymous scroll area.
- `user-select: none` on The gutter and the prompt: Not ARIA, but the same intent: these characters are not content and must never reach a selection or the clipboard.
- Focus: The copy control keeps its focus ring after activation — a control that visually changes on success must not also appear to lose focus. Focus never moves on copy; the user stays exactly where they were.
- Announce the language and line count before the code: "TypeScript, 9 lines". Reading nine lines of punctuation with no warning is disorienting.
- The copy confirmation must be announced. "Copied" from a polite live region is enough; do not use assertive, which interrupts.
- A masked secret should announce as masked — "API key, hidden" — so a screen-reader user knows the reveal control exists and why.
- Touch: The copy control is 44px on coarse pointers and always visible — hover-revealed controls do not exist on touch, and hand-selecting a 40-character key on a phone is the worst interaction in any developer product. Blocks scroll horizontally with momentum rather than wrapping, and the block itself must not swallow the page’s vertical scroll.

## Notes

- Copying innerText, so line numbers and the shell prompt land on the clipboard.
- No confirmation, so users press the button repeatedly and then paste to check.
- A visual tick with no live-region announcement, leaving screen-reader users with no feedback at all.
- Every copy button on the page named "Copy", so assistive tech reports six identical controls.
- Hover-only copy controls, which are invisible on every touch device.
- Syntax colors ported straight from a code editor, where comments routinely sit around 2.5:1.
- A scrollable block with no tabindex, unreachable and unscrollable by keyboard.
- Offer a package-manager switcher (npm / pnpm / yarn / bun) on install commands and remember the choice across the whole site. It is the single highest-value affordance on any docs page.
- Show the copy control on focus as well as on hover, or keyboard users never discover it exists.
- Truncate long single-line values in the middle rather than the end — the tail of a key is what people check against.
- If a snippet contains a placeholder the user must replace, mark it visually and keep it in the copied string. Silently substituting their real key is worse than making them edit one word.
- Highlight on the server or at build time where you can. A client-side highlighter on twenty blocks is a measurable chunk of main-thread time on first paint.
- Do not re-highlight on every render. Memoize on the source string and the language, or a page of snippets re-tokenizes on every keystroke elsewhere.
- Virtualize blocks over roughly 500 lines — but a 500-line block in a doc page is a design problem before it is a performance one.
- The clipboard API is async and can reject on an insecure origin. Always keep the legacy fallback; failing silently on http:// is a support ticket nobody can diagnose.
