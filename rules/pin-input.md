# Pin Input

Fixed-length codes in per-digit boxes, with paste that fills every box and SMS autofill that actually fires.

Also called: OTP Input, Verification Code, 2FA Code.

## Sizes

| Size | Height | Gap | Type | Min width | Use |
| --- | --- | --- | --- | --- | --- |
| Small | 36px | 6px | 15px | 32px | Inside a dialog, or when eight boxes must fit a narrow column. |
| Medium | 44px | 8px | 17px | 40px | The default. Clears the touch minimum with no extra padding. |
| Large | 56px | 10px | 21px | 48px | A dedicated verification screen where the code is the only thing on it. |
| Group separator | — | 16px | — | — | Double the standard gap, with a short dash. Only worth it past six digits. |
| Max length | — | — | — | 8 boxes | Past eight, boxes wrap on a phone and a single monospace field is better. |

## Parts

- **Box size** (40 × 44px (md)): Taller than wide, so a single character sits in a portrait slot rather than a square. 44px tall clears the touch minimum without padding.
- **Gap** (8px, 16px at a group break): Even spacing reads as one value. The double gap at a break is what chunks eight digits into two fours.
- **Type** (17px monospace, centered): Monospace so every digit sits identically in its box, and larger than body text because these characters are being checked against another screen.
- **Focus** (Border + 3px halo, one box): Only the active box is focused. The group border never changes on focus, or six boxes appear active at once.
- **Status** (Applied to every box): A wrong code is wrong as a whole. Marking one box red claims you know which digit was mistyped.
- **Autofill anchor** (First box only): autocomplete="one-time-code" on box one. On every box, the platform fills each with the entire code.
- **Group label** (One for all boxes): role="group" with a name. Six unlabeled inputs announcing "edit text, blank" is the worst outcome available here.

## Do

- **Make paste fill every box.** Users copy the code from an SMS or an email. Filling only the focused box breaks the primary path and fails silently.
- **Put autocomplete="one-time-code" on the first box only.** It is what makes iOS and Android offer the code above the keyboard. On every box, the platform fills each one with the whole code.
- **Backspace on an empty box clears the previous one.** One press, one deletion. Requiring a move then a delete is the detail that makes an otherwise fine implementation feel wrong.
- **Submit automatically when the last digit lands.** The user has nothing left to decide. A Verify button after the sixth digit is a click that exists only because the form was not paying attention.

## Don’t

- **Do not leave the boxes unlabeled.** Six inputs each announcing "edit text, blank" gives a screen-reader user no idea what is being asked or how many digits are left.
- **Do not mark a single box as wrong.** You do not know which digit was mistyped — the server rejected the whole code. Coloring box three implies knowledge you do not have.
- **Do not use it for long or alphanumeric codes.** Twelve boxes wrap to two rows on a phone and the grouping benefit disappears. A monospace field with a format hint is better.
- **Do not clear the code on a failed attempt.** Usually one digit was mistyped. Wiping all six means transcribing the whole code again, and the code may have expired by then.

## Accessibility

- Box borders owe 3:1 — they are the only thing showing how many digits are expected.
- The digits owe 4.5:1. They are being checked against another screen, so legibility matters more here than almost anywhere.
- The error state changes every border plus the message, so it survives grayscale.
- A masked box must still show that it contains something — an empty box and a masked one cannot look alike.
- Key 0–9: Enters a digit and advances to the next box.
- Key Backspace: Clears the current box, or clears the previous one and moves there if the current box is empty.
- Key ← / →: Moves between boxes without changing anything.
- Key ⌘ / Ctrl + V: Fills every box from the pasted string, ignoring separators.
- Key Tab: Leaves the whole group. Boxes are not individual tab stops — Tab six times to leave a code field is punishing.
- `role="group"` on The container: With aria-label: "Verification code, 6 digits". This is what makes the boxes one question.
- `aria-label` on Each box: "Digit 1 of 6". Never bare — an unlabeled box announces as "edit text, blank".
- `autocomplete="one-time-code"` on The first box only: Triggers platform autofill. On every box it fills each one with the entire code.
- `inputmode="numeric"` on Each box: Numeric keypad on mobile. With type="text", so leading zeros survive.
- `aria-invalid` on Every box: The whole code is wrong, not one digit.
- `role="status"` on The result message: Announces success or failure. A silent failure leaves the user staring at an unchanged screen.
- Focus: Focus moves automatically as digits are entered, and selects the box content on focus so typing replaces rather than appends. On a failed attempt, focus returns to the first box with the code intact — ready to correct, not to retype.
- The group announces once: "Verification code, 6 digits, group". Each box then announces its position.
- Announce completion: "Code complete, verifying". Auto-submit with no announcement leaves the user unsure anything happened.
- WCAG 2.2’s Accessible Authentication criterion is why paste must work — requiring a user to transcribe a code by memory is exactly the cognitive test it prohibits.
- Touch: inputmode="numeric" with type="text" gives the keypad without stripping leading zeros. Boxes at 44px tall clear the target minimum without padding. Keep the whole group above the on-screen keyboard — a code field that scrolls under the keyboard while autofill offers the code above it is the worst possible arrangement.

## Notes

- Paste filling only the focused box, breaking the primary path silently.
- autocomplete="one-time-code" on every box, so autofill puts the whole code in each one.
- Unlabeled boxes announcing "edit text, blank" six times.
- Backspace needing two presses to delete the previous digit.
- Clearing the whole code on a failed attempt, forcing a full retype.
- Marking one box as the wrong digit, when the server only rejected the whole code.
- type="number", which strips leading zeros and adds a spinner.
- Boxes as individual tab stops, so leaving the field takes six Tab presses.
- Keep the destination editable on this screen. A mistyped email otherwise means restarting the entire flow, and that is where verification funnels lose people.
- Put a cooldown on Resend and show the countdown. Without it users press it repeatedly and receive three codes, only the last of which works.
- Say how long the code lasts. "Expires in 10 minutes" prevents the confused retry after someone comes back from another tab.
- Accept the code with spaces or dashes when pasted. Some clients format the code in the message body.
- Focus the first box on mount, so a user who is already holding the code can start typing immediately.
- Keep one string in state, not an array of characters. Paste and platform autofill both arrive as one value, and an array turns that into a merge problem.
- Debounce nothing here. The code is six characters and every keystroke should be instant.
- Do not re-render the whole form on each digit. Keep the code local and lift it on completion.
