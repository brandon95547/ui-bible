# Phone Input

Country selector, live formatting as the user types, and storing E.164 no matter what shape it arrived in.

Also called: Tel Input, Country Code Input.

## Sizes

| Size | Height | Padding | Type | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 10px | 14px | 13rem | — | Dense CRM forms and table filters. |
| Medium | 36px | 0 10px | 15px | 15rem | — | The default. |
| Large | 44px | 0 12px | 16px | 16rem | — | Sign-up and checkout, especially on touch. |
| Country button | — | — | — | 5rem | — | Wide enough for a four-character dial code plus a flag and a chevron without truncating. |
| Country list | max 256px | — | — | — | 18rem | Searchable past about twenty entries — nobody scrolls to Zimbabwe. |

## Parts

- **Country button** (Flag + dial code + chevron): The dial code is the part users verify, so it must stay visible. A flag alone is ambiguous — several countries share +1 and several share a flag at 16px.
- **Divider** (1px, inset 6px): Separates two targets inside one field. Inset from the top and bottom so it reads as a seam rather than a border.
- **Number** (Monospace, tabular): Monospace so the groups stay aligned as digits are typed and deleted, and so 1 and l cannot be confused when the number is read back aloud.
- **Placeholder** (A real example number): The country’s own example, not "Enter phone number". It teaches the expected grouping without a single word of instruction.
- **Live mask** (Applied on input): Groups the digits as they are typed. Must never block a character it does not expect — numbering plans change and the mask will be wrong for somebody.
- **Shared focus ring** (Around the whole field): One value, one field, one ring. Two separate rings makes it look like two questions.

## Do

- **Store E.164, always.** It is the only format a telephony API accepts without guessing. What the user typed is a display concern; what you store has to be dialable.
- **Default the country from the user, not the browser.** A saved profile country beats an IP guess, which beats the browser locale. Getting it right removes an interaction from the most abandoned form in most products.
- **Accept any paste and normalize it.** Contact cards contain brackets, spaces, dots and a leading zero after the country code. All of them are the same number and all of them should just work.
- **Use type="tel" with inputmode="tel".** It gives the numeric keypad with the symbols phone numbers actually use, and it does not strip leading zeros the way type="number" does.

## Don’t

- **Do not use type="number".** It strips the leading zero most national formats depend on, rejects the plus sign, and puts a spinner on a value that has no order.
- **Do not block characters the mask does not expect.** Numbering plans change and your mask is out of date for someone right now. Format loosely, validate on submit, and never swallow a keystroke.
- **Do not show a flag with no dial code.** Several countries share +1, several flags are indistinguishable at 16px, and a flag alone is a political statement in some territories. The dial code is the unambiguous part.
- **Do not validate against a regex you wrote.** National numbering plans are large, inconsistent and constantly revised. Use a maintained library, or validate only that the number is plausibly long enough.

## Accessibility

- The dial code owes 4.5:1 — it is part of the value, not decoration.
- The seam between the country button and the input must reach 3:1: it is the boundary between two separate targets.
- Flags are decorative and aria-hidden, because emoji rendering varies wildly and cannot be relied on to convey anything.
- The example placeholder owes 4.5:1 like any other text.
- Key Tab: Reaches the country button, then the number field. Two controls, two stops.
- Key Enter / Space / ↓: On the country button, opens the list and focuses the current country.
- Key A–Z: Typeahead in the country list, matching the country name — not the dial code, which nobody remembers.
- Key Esc: Closes the country list and returns focus to the button.
- Key ⌘ / Ctrl + V: Pastes and normalizes, including switching the country when a dial code is present.
- `autocomplete="tel-national"` on The number field: With autocomplete="tel-country-code" on the country control. Split tokens are what let a browser fill both halves correctly.
- `aria-label` on The country button: Must include the country and the code: "Country code: United Kingdom +44". A flag has no accessible name.
- `role="listbox" / "option"` on The country list: With aria-selected on the current country.
- `aria-describedby` on The number field: Points at the example format, so the expected shape is read before typing rather than discovered by failing.
- `aria-invalid` on The number field: On a validation failure, paired with a message naming the country: "That number is too short for the United Kingdom."
- Focus: The two controls share one visible focus ring around the whole field, drawn with focus-within, plus an inner ring on whichever control has focus. Selecting a country returns focus to the country button, not to the number field — the user may want to check what they picked.
- Announce the selected country and code when it changes: "United Kingdom, plus four four".
- Read the example format via aria-describedby before the user types. Discovering the expected shape through an error is the worst possible order.
- Do not announce the mask as it applies. A live region firing on every keystroke while a number regroups is unusable.
- Touch: inputmode="tel" gives the keypad with * and #, which a plain numeric pad lacks. The country list should be a full-screen sheet with a search field on a phone — a floating list of two hundred countries under an on-screen keyboard is unusable. Field height goes to 44px, and the country button needs its own 44px target.

## Notes

- type="number", which strips the leading zero and makes the number undialable.
- Storing the formatted string, so the telephony API is handed brackets and spaces.
- A hand-written regex that rejects most of the world’s valid numbers.
- maxLength on a mask, making some valid numbers impossible to enter.
- A flag with no dial code, which is ambiguous at every size.
- Rejecting pasted numbers with separators — which is how most numbers arrive.
- A country list with no search, forcing a scroll through two hundred entries.
- Make the country list searchable past about twenty entries. Nobody scrolls to Zimbabwe, and typing "zim" is one second versus fifteen.
- Sort your shipping markets to the top of the list with a divider beneath them, then the rest alphabetically.
- Show the country’s own example number as the placeholder. It communicates the expected grouping without a word of instruction.
- If you verify by SMS, show the number back in E.164 on the confirmation step. Users check the digits, and the grouped display hides a transposition.
- Never require a phone number you do not dial. It is the single most abandonment-inducing optional field in most sign-up forms.
- A full numbering-plan library is several hundred kilobytes. Load it lazily on focus, or ship the metadata for only the countries you serve.
- Debounce validation until blur. Validating a partial number on every keystroke means showing an error for every number in the world while it is being typed.
- Cache the mask per country rather than recomputing it on each render — masking runs on every keystroke.
