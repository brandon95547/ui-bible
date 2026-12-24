# Search Input

Query entry with a clear button, a debounce, suggestions and recent searches. The one field where a placeholder can carry the label.

Also called: Search Box, Search Bar, Query Field.

## Sizes

| Size | Height | Padding | Icon | Type | Min width | Max width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 28px 0 28px | 14px | 14px | — | — | — | Table toolbars and filter bars, where it narrows what is already visible. |
| Medium | 36px | 0 32px | 15px | 16px | 16rem | — | — | The default. App headers and page-level search. |
| Large | 48px | 0 44px | 18px | 17px | — | — | — | A dedicated search page, where the field is the subject of the screen. |
| Clear button | 20px | — | — | — | 20px | — | 44px on coarse pointers | Appears only when there is a query. |
| Suggestion panel | max 18rem | — | — | — | — | Matches the field | — | About 8 rows before it scrolls. Wider than the field reads as a different component. |

## Parts

- **Magnifier** (15px, leading, aria-hidden): Leading, always. A trailing magnifier reads as a submit button, and users then expect nothing to happen until they press it.
- **Placeholder** (Names the scope): "Search services…" not "Search". Scope is the single most useful thing the field can say, because it sets expectations before the first query fails.
- **Clear button** (20px, conditional): Present only when there is a query. It must restore the full result set, not just blank the text — clearing the box and leaving filtered results is a bug users cannot diagnose.
- **Shortcut hint** (Kbd, trailing, when empty): Swaps out for the clear button once typing starts. It is how anyone learns the shortcut exists.
- **Debounce** (300ms on the request): On the fetch only. The characters appear instantly; a debounced input feels broken within two keystrokes.
- **Suggestion panel** (6px below, full width): Matched to the field width so the two read as one control. Max 8 rows before it scrolls.

## Do

- **Debounce the request, not the input.** Characters must appear the instant they are typed. A debounced value feels broken within two keystrokes, and users start pressing keys harder.
- **Name the scope in the placeholder.** "Search services…" sets expectations before the first query fails. "Search" makes the user find the boundary by hitting it.
- **Announce the result count.** It is the only confirmation the query did anything. Without it a screen-reader user types and hears nothing at all.
- **Show recent searches on focus.** The empty state is free real estate for teaching what is searchable. Recents also make the second search of a session almost instant.

## Don’t

- **Do not require a submit press.** Live filtering is the expectation now. If the query genuinely is expensive, debounce longer and show a loading state — do not make the user press a button to find out.
- **Do not render a stale response.** A slow request for "ap" landing after a fast one for "api-gateway" replaces correct results with wrong ones, and nothing on screen explains it.
- **Do not show a permanent clear button.** A × on an empty field is a control that does nothing. Users press it once to find out and then distrust it when it matters.
- **Do not put the magnifier at the end.** A trailing magnifier is a submit button in every other product the user has used. They will type, wait, and then press it.

## Accessibility

- The placeholder owes 4.5:1. It carries the field’s meaning here, which makes the usual "it is just a hint" excuse even weaker than normal.
- The magnifier owes 3:1 as a meaningful icon — it is what identifies the control.
- The clear button must reach 3:1 against the field fill. At 14px inside a low-contrast well it is easy to lose.
- The active suggestion row must be distinguishable from idle rows without relying on color alone.
- Key / or ⌘K: Focuses the field from anywhere, when no other input has focus. Advertise it with a Kbd hint in the field.
- Key ↓: Moves into the suggestions. Focus stays in the input; aria-activedescendant moves the highlight.
- Key Enter: Accepts the highlighted suggestion, or runs the typed query when nothing is highlighted.
- Key Esc: Closes the suggestions on the first press, clears the query on the second. Two presses, two distinct outcomes.
- Key Tab: Leaves the field and closes the panel without accepting anything.
- `type="search"` on The field: Gives the searchbox role and the platform’s own clear affordance on some browsers.
- `aria-label` on The field: Mandatory when there is no visible label. A placeholder is never an accessible name.
- `role="combobox"` on The field: Only when suggestions exist, with aria-expanded, aria-controls and aria-activedescendant.
- `aria-live="polite"` on The result count: Debounced to about 500ms after typing stops. Announcing per keystroke is unusable.
- `aria-busy` on The results region: While the request is in flight, so the user knows the silence is loading rather than nothing.
- `aria-label` on The clear button: "Clear search". It is a distinct control and needs its own name.
- Focus: Clearing returns focus to the field, not to the body — the user almost always wants to type a new query. Accepting a suggestion also returns focus to the field, with the query filled in.
- Announce the count after typing settles: "3 of 48 services match". This is the only feedback that exists for a non-visual user.
- When suggestions open, announce how many: "6 suggestions available".
- A zero-result state must be announced, not just rendered. Silence is indistinguishable from a request that never fired.
- Touch: The clear button needs a 44px target, which usually means growing the field to 44px. Set enterKeyHint="search" so the on-screen keyboard shows a search key. Suggestions on mobile should render inline under the field rather than as a floating panel — the keyboard covers the lower half of the screen and a floating panel lands underneath it.

## Notes

- Debouncing the input value, so typed characters appear late and the field feels broken.
- No stale-response guard, so slow results for an earlier query overwrite correct ones.
- A placeholder with no aria-label, leaving the field unnamed for assistive tech.
- A permanent clear button that does nothing on an empty field.
- Clearing the text without restoring the results, leaving a filtered list with an empty search box.
- No result count, so nothing confirms the search ran.
- A trailing magnifier, which every user reads as a submit button.
- Put the query in the URL. A search result that cannot be shared or bookmarked is half a feature, and back should return to the previous query rather than the previous page.
- Highlight the matched substring in results. It explains why each row is there and makes a fuzzy match feel intentional rather than random.
- Search across synonyms, not just the literal string. Half your users will type "delete" for what you named "remove".
- Cache the last few queries in memory. Backspacing through a query should not re-request every intermediate state.
- Trim whitespace before searching but not while typing — trimming as they type eats the space before the next word.
- Cancel in-flight requests with an AbortController when the query changes. Without it, a fast typist has six requests racing to render.
- Filter client-side under about 1,000 items. A round trip to filter a list already in memory is latency the user pays for nothing.
- Index once on mount rather than lowercasing every item on every keystroke — with a few thousand rows that difference is visible.
- Debounce the live-region announcement separately and more slowly than the fetch. Around 500ms after typing stops is right.
