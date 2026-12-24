# Password Input

Reveal toggle, Caps Lock warning, a strength meter that shows the rules — and why blocking paste makes accounts less secure, not more.

Also called: Secret Field, Passphrase Input.

## Sizes

| Size | Height | Padding | Radius | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 36px 0 10px | — | 14px | — | — | Re-authentication inside a dialog. |
| Medium | 36px | 0 40px 0 12px | — | 16px | — | — | The default. |
| Large | 44px | 0 44px 0 14px | — | 17px | — | — | Sign-in and sign-up pages, where the field is the page. |
| Reveal toggle | 28px | — | — | — | 28px | 44px on coarse pointers | Inside the field, right-aligned, 6px from the edge. |
| Strength bar | 4px | — | full | — | — | — | Full field width, directly beneath it, with the label beside the value. |

## Parts

- **Mask character** (Browser default (•)): Never a custom character. The native mask is what password managers and screen readers detect, and replacing it breaks both.
- **Reveal toggle** (28px, inside the field): Inside the border so it reads as part of the control. Its accessible name changes with the state — "Show password" / "Hide password" — and it is a toggle button, not a checkbox.
- **Reveal timeout** (Optional, 8–15s): Re-masking after a delay protects a screen left unattended. Only defensible on shared devices; on a personal one it is an interruption.
- **Caps Lock warning** (Warning tone, on focus): Detected from the keyboard event’s modifier state, shown only while the field has focus. Shouting about Caps Lock on an unfocused field is noise.
- **Strength meter** (4px bar + rule list): Appears after the first character, never before. An empty field showing "Weak" is an accusation.
- **Rule list** (12px, live per rule): Each rule ticks as it is met. This is the part that teaches; the bar alone is a verdict with no appeal.

## Do

- **Allow paste.** Users who cannot paste abandon password managers and fall back to passwords they can remember. Blocking paste measurably lowers the strength of the passwords you receive.
- **Use the right autocomplete token.** current-password fills the saved credential; new-password offers to generate one. The wrong token means the manager either does nothing or overwrites a good entry with a half-typed value.
- **Warn about Caps Lock while focused.** The user cannot see what they typed. Without the warning, an all-caps password is a failure with no visible cause — and they will retype it identically.
- **Show the rules, not just a verdict.** "Weak" tells the user they failed. Three live checks tell them what to do next, which is the only thing they actually need.

## Don’t

- **Do not block paste or autofill.** It is the clearest case of security theater in the whole system. The users it inconveniences are exactly the ones using a password manager, and they are the ones with strong passwords.
- **Do not enforce composition rules on sign-in.** The password already exists. Validating its shape at sign-in tells an attacker your rules and tells a legitimate user nothing they can act on.
- **Do not ask for a confirm field when a reveal exists.** Confirm compensates for not being able to see. The reveal toggle removes that problem, and the second field mostly collects the same typo twice.
- **Do not cap the length.** A maximum length signals the password is being stored in a way it should not be, and it breaks the long passphrases a manager generates.

## Accessibility

- The mask dots owe 4.5:1. They are how a user counts what they typed, and browsers often render them lighter than the input color.
- The strength meter must not rely on color alone — the label ("Weak", "Strong") carries the same information for the 8% who cannot distinguish red from green.
- Met and unmet rules differ by icon as well as color, for the same reason.
- The reveal glyph at 16px owes 4.5:1 against the field fill.
- Key Tab: Reaches the field, then the reveal toggle. The toggle is a real button and must be reachable.
- Key Space / Enter: Toggles reveal. Focus stays on the toggle; it must not jump back to the field.
- Key ⌘ / Ctrl + V: Pastes. Never intercepted.
- Key Enter: Submits the form from the field, as in any single-line input.
- `autocomplete` on The field: current-password or new-password. This is a functional attribute, and 1.3.5 requires it.
- `aria-pressed` on The reveal toggle: It is a toggle button. Its label should also change — "Show password" / "Hide password".
- `aria-describedby` on The field: Points at the requirements list, so the rules are read before the user types rather than after they fail.
- `role="status"` on The Caps Lock warning: Polite. It must be announced, not merely colored, or the user who most needs it never learns.
- `aria-live="polite"` on The strength label: Debounced to roughly every 500ms. Announcing on every keystroke is unusable.
- `aria-invalid` on The field: On a failed sign-in, set on the form rather than the field — you do not know which of the two was wrong, and guessing helps an attacker.
- Focus: Toggling reveal must not move focus or reset the caret. The naive implementation swaps the input type and the caret jumps to the end — preserve selectionStart and selectionEnd across the swap.
- Announce the requirements before the user types, via aria-describedby. Discovering them through failure is the worst possible order.
- The reveal toggle must announce its state: "Show password, toggle button, not pressed".
- Caps Lock must be announced, not just colored. It is the one warning where the affected user is least able to see what went wrong.
- WCAG 2.2’s Accessible Authentication criterion means no cognitive test may be required to sign in — paste, autofill and a reveal toggle are how you satisfy it.
- Touch: The reveal toggle needs a 44px target, which usually means growing the field to 44px rather than shrinking the glyph. Set autocomplete correctly so the platform keychain offers to fill — on mobile that is how most people sign in, and a wrong token silently removes the option.

## Notes

- Blocking paste, which pushes users off password managers and onto weaker passwords.
- The wrong autocomplete token, so the manager fills nothing or overwrites a good entry.
- A maximum length, which suggests the password is being stored rather than hashed.
- A strength bar with no rules, which rejects without instructing.
- The caret jumping to the end when the user toggles reveal.
- Enforcing composition rules at sign-in, where the password already exists.
- Custom mask characters, which break password-manager detection and screen-reader announcements.
- A Caps Lock warning that is colored but never announced.
- Do not enforce a maximum length. A cap signals the password is not being hashed, and it breaks the long passphrases managers generate.
- Check against a breached-password list rather than adding composition rules. "Summer2024!" satisfies every rule most products ship and is in every wordlist.
- On a failed sign-in, never say which field was wrong. "Email or password is incorrect" is the correct message, and it is also the kind one.
- Offer the reveal toggle on sign-in too, not only sign-up. Typos happen more often on the field where there is no confirm.
- Keep the requirements visible after submission fails. Hiding them at the moment of failure is the most common version of losing the instructions.
- Debounce strength calculation by about 150ms. A real strength estimator like zxcvbn is not free on every keystroke.
- Load the strength library lazily, only on the sign-up route. It is a few hundred kilobytes that the sign-in page has no use for.
- Never send the password anywhere for strength checking. Breach checks use k-anonymity — send the first five characters of the SHA-1 hash and nothing else.
