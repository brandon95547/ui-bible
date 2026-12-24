# Breadcrumbs

Location, not history. They answer "where am I in this hierarchy" and give a one-click route back up it — nothing more.

Also called: Breadcrumb Trail, Path.

## Sizes

| Size | Height | Gap | Type | Min width | Max width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Default | 20px | 4px | 13px | — | 100% | Page headers. One line, always. |
| Per-crumb max | — | — | — | — | 16ch | Truncate long names with an ellipsis and a title attribute. |
| Collapse at | — | — | — | 4 items | — | Above four levels, collapse the middle rather than wrapping. |
| Mobile | — | — | — | — | 100vw − 48px | Show the parent and the current page only, or a single back link. |

## Parts

- **Type size** (13px · text-caption): Deliberately small. Breadcrumbs are context, not content — they should be findable but never compete with the page title below them.
- **Ancestor color** (--ds-fg-muted): Muted and underlined only on hover. A row of six blue underlined links is louder than the page it describes.
- **Current page** (--ds-fg, 500 weight): Full contrast, not a link, and marked aria-current="page". The contrast step is what makes the trail read as a position.
- **Separator** (13px chevron, aria-hidden): Hidden from assistive tech. Without that, a screen reader announces "greater than" between every level.
- **Collapse threshold** (4 items): Keeps the first and the last two. The middle is the least useful part of a path, and collapsing beats wrapping.
- **Gap** (4px around the separator): Tight, so the whole trail reads as one string. Wide gaps make each crumb look like an independent link.

## Do

- **Make the last crumb the current page and not a link.** It is the anchor that makes the rest of the trail meaningful. A clickable current page reloads the page the user is already on, which is a small broken promise.
- **Collapse the middle, not the end.** The root gives orientation and the last two give position. The levels in between are the ones users least need, so they are the ones to hide.
- **Use the real names, not the route segments.** "Acme Corporation › Production › api-gateway" is a location. "/w/8f21c/env/prod/svc/4021" is a URL, and it means nothing to the person reading it.
- **Truncate individual crumbs, not the trail.** One very long project name should shorten with an ellipsis, with the full name in a tooltip that also opens on focus. Dropping levels because one name is long loses structural information.

## Don’t

- **Do not show history.** Breadcrumbs describe where the page is, not how the user got here. A history trail differs per visitor, cannot be shared, and answers a question nobody asked.
- **Do not wrap onto a second line.** A wrapped trail reads as body copy and stops working as a location indicator. Collapse the middle instead — the row must stay on one line.
- **Do not use breadcrumbs for a flat structure.** If every page is one level deep, the trail is always "Home › Page". That is a title with extra chrome, and it takes up space that the title deserves.
- **Do not make breadcrumbs the primary navigation.** They only go up. A user who wants a sibling — a different project in the same workspace — has to climb and then descend. That is what a sidebar is for.

## Accessibility

- Ancestor links use --ds-fg-muted at 13px, which sits at 4.6:1 — the floor. Do not go lighter to make them recede further.
- The separator is decorative and exempt, but it should still be visible enough to read as a separator rather than a rendering artifact.
- Hover must change more than the cursor. Ours moves the label to full foreground contrast.
- Key Tab: Moves through each ancestor link. The current page is not focusable.
- Key Enter: Navigates to the ancestor.
- Key Enter (on ellipsis): Expands the collapsed middle in place.
- `nav[aria-label="Breadcrumb"]` on The container: Makes it a landmark, so screen-reader users can jump to it or skip it.
- `<ol> / <li>` on The trail: An ordered list, because the order is the hierarchy. A row of spans conveys nothing.
- `aria-current="page"` on The last crumb: The value is "page", not "true". This is what identifies the current location.
- `aria-hidden="true"` on Separators: Otherwise a screen reader announces "greater than" between every level.
- `aria-label` on The ellipsis button: "Show all breadcrumb levels", not a bare ellipsis.
- `title` on Truncated crumbs: Gives the full name on hover when the visible label is clipped.
- Focus: Standard focus ring at 4px radius. Because the crumbs are small and close together, the 2px offset matters — a flush ring on 13px text is very hard to see.
- Announced as "Breadcrumb, navigation, list of 4 items". The list structure is what gives the count and the position.
- The current page announces as "Build 4021, current page" thanks to aria-current. Without it, the last item is just another list item.
- Do not add "You are here" as visually hidden text. aria-current already says it, and duplicating it is verbose.
- Touch: Crumbs are 13px text and need padding to reach a 44px target on touch. On narrow screens, prefer a single "‹ Production" back link over a full trail.

## Notes

- Making the current page a link, so clicking it reloads the page the user is already on.
- Forgetting aria-hidden on the separators, so a screen reader reads "greater than" between every level.
- Using spans instead of an ordered list, which loses the count and the position for assistive tech.
- Letting the trail wrap onto two lines instead of collapsing the middle.
- Showing route segments instead of human names, which turns a location indicator into a URL.
- Derive the trail from the route, never from navigation history. A trail assembled from where the user has been is a different and much less useful component.
- On mobile, replace the full trail with a single "‹ Parent" link. It is the same affordance in a tenth of the space.
- If a crumb’s name can be very long — user-entered project names usually can — cap it at about 16 characters and put the full name in a title attribute.
- Put breadcrumbs above the page title, never below it. They are context for the title, and context comes first.
- Breadcrumbs are cheap, but resolving names for every ancestor can mean several requests. Include the ancestor names in the page payload rather than fetching them separately.
- Prefetch the parent route on hover. Going up one level is by far the most common breadcrumb interaction.
- Do not animate the collapse expansion. It is a rare, deliberate action and animation just delays it.
