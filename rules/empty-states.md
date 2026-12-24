# Empty States

The most expensive screen in a product is the one with nothing on it and no way forward. Four different kinds of empty, four different jobs.

Also called: Zero State, Blank Slate, No Data.

## Sizes

| Size | Padding | Icon | Gap | Max width | Use |
| --- | --- | --- | --- | --- | --- |
| Compact | 40px 24px | 44px container | 12px | 24rem | Inside a table body, a card, or a sidebar section. |
| Default | 64px 32px | 56px container | 16px | 24rem | A full page region — the main content area of a screen. |
| Onboarding | 56px 32px | 56px container | 20px | 28rem | First run. Room for two actions and a documentation link. |
| Inline | 12px 0 | — | — | — | One line of muted text. No icon, no action, for genuinely unremarkable emptiness. |

## Parts

- **Icon container** (56px, 16px radius): A tinted square, not a large illustration. Big enough to anchor the block, small enough to keep the action above the fold.
- **Vertical padding** (64px, 40px compact): Generous, because the emptiness is the point — a cramped empty state reads as a rendering failure rather than a designed state.
- **Title** (18px · text-h3): A real heading element, so screen-reader users landing in the region understand it immediately.
- **Description width** (max 24rem): About 45 characters per line. Centered text needs a narrower measure than left-aligned, because every line starts in a different place.
- **Action gap** (16px below the text): Close enough to read as the answer to the description. A large gap makes the action look like a separate, optional thing.
- **Secondary action** (Tertiary variant, beside): One primary and at most one secondary. A third action turns guidance into a menu.

## Do

- **Always give one clear next action.** An empty state without an action is a dead end. The user came here to do something; tell them what that something is.
- **Distinguish "no results" from "no data".** They need opposite actions. No results should widen the filter; no data should create the first item. Showing "Create a project" when a search failed is actively unhelpful.
- **Echo the search term back.** "No deployments match gateway-v3" confirms what was searched. "No results" leaves the user wondering whether their query even registered.
- **Treat first run as onboarding.** It is read once, by every new user, at the moment they decide whether to continue. Explain the concept, not just the button — this is the highest-leverage copy in the product.

## Don’t

- **Do not leave a dead end.** A gray box saying "No data" gives the user nothing. They cannot tell whether something is broken, whether they lack permission, or what they should do.
- **Do not use a huge illustration.** A 400px graphic pushes the action below the fold on a laptop and makes an already-empty region feel emptier. The action is the point.
- **Do not be cute at the wrong moment.** Whimsy is fine on inbox zero. It is grating on a permissions failure, where the user is blocked and wants a route to whoever can unblock them.
- **Do not show an empty state while loading.** "No projects yet" flashing before the data arrives tells the user their work has been deleted. Distinguish loading from empty, always.
- **Do not show an outage as empty.** “Create your first project” after a failed request tells people their work was deleted. Say it could not be loaded, and offer Try again.

## Accessibility

- The description uses --ds-fg-muted, the tightest pair in the system at 4.6:1. Do not go lighter for a "softer" empty state.
- The icon is decorative and exempt, but if it carries meaning — an error icon — it must reach 3:1.
- Key Tab: Reaches the primary and secondary actions. The block itself is not focusable.
- Key Enter: Activates the focused action.
- `<h2> or <h3>` on The title: A real heading, so the region has an entry in the document outline.
- `aria-hidden="true"` on The icon: Decorative. The title carries the meaning.
- `role="status"` on A no-results state: So the change from 12 results to 0 is announced after a filter or search.
- `aria-live="polite"` on The results region: Announce the count, not the whole empty state, on every filter change.
- Focus: After a search returns nothing, keep focus in the search field. Moving it to the empty state means the user has to tab back to correct their query.
- A sighted user sees the list is empty at a glance. A screen-reader user needs to be told — announce "No results" through the live region on the results container.
- The heading gives the region a name in the landmarks list, which is how screen-reader users navigate between regions.
- Do not announce the description as well as the title on every filter change. The title alone is enough.
- Touch: The primary action must be at least 44px and centered, which puts it in easy reach on mobile. Keep the secondary action below rather than beside it on narrow screens.

## Notes

- Rendering the empty state while loading, which tells the user their data is gone.
- The same generic copy for "no data" and "no results", so the action is wrong in one of the two cases.
- No action at all, leaving the user with nowhere to go.
- Moving focus into the empty state after a search, so the user has to tab back to fix their query.
- A large illustration that pushes the action below the fold on a laptop.
- Write the empty state before you write the list. It forces you to articulate what the feature is for, and that sentence is usually the best copy in the product.
- For a first-run state, offer a sample or a template alongside the real action. "Deploy a sample app" converts far better than a blank form.
- Keep the search term in the title but truncate it at about 40 characters, or a pasted paragraph breaks the layout.
- Inbox-zero states are one of the few places where a small piece of personality is genuinely welcome. Use it there and nowhere else.
- Do not fetch anything from an empty state. It is often rendered dozens of times as filters change, and each render should be free.
- Preload the destination of the primary action. The user is very likely to press it, and it is usually the heaviest route in the app.
- Avoid animating the empty state in. It appears after a load and after every failed filter; animation makes both feel slower.

## Sources

- [Primer: degraded experiences](https://primer.style/product/ui-patterns/degraded-experiences/)
