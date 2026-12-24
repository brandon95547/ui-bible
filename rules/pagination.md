# Pagination

Splitting a long result set into pages a user can return to. The real question is never "how many per page" — it is whether the user needs to get back to where they were.

Also called: Pager, Load More, Infinite Scroll.

## Sizes

| Size | Height | Gap | Type | Min width | Touch | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 28px | 2px | 15px | 28px | — | Inside a card or a compact table footer. |
| Medium | 32px | 2px | 15px | 32px | 44px on coarse pointers | The default. |
| Range summary | — | — | 13px | — | — | Left of the controls on desktop, above them on mobile. |
| Page size select | 32px | — | — | 7rem | — | 10 / 25 / 50 / 100. Persist the choice — it is a preference, not a per-visit decision. |
| Load more | 36px | — | — | 10rem | — | Centered under the list, with the loaded-of-total count beneath it. |

## Parts

- **Range summary** ("76–100 of 1,284"): Placed before the controls, because it is the answer to "did my filter work?" and that question comes before "where do I go next?".
- **Target size** (32 × 32px): Square, so a one-digit and a three-digit page are the same target. Ragged widths make the row jitter as the numbers grow.
- **Current page** (Accent fill + aria-current): Not a link. It is where you already are, so it is not a target — and aria-current="page" is what tells a screen reader that.
- **Ellipsis** (Static, aria-hidden): Not a button. Making it clickable to expand hidden pages is a target that behaves differently from every one beside it.
- **Siblings** (1 either side): One neighbor covers "the next one" and "the one I just left". Two is defensible on wide tables; zero makes the control read as broken.
- **Prev / Next** (32px, disabled at the ends): Disabled rather than removed. Removing them shifts every number sideways at exactly the moment the user reaches the first or last page.
- **Gap** (2px between numbers): Tight, so the run of numbers reads as one control. The gap to Prev and Next is 8px, marking them as a different kind of action.

## Do

- **Put the page in the URL.** A page number that vanishes on refresh is not a position. Bookmarking, sharing and browser back are most of what pagination is for over infinite scroll.
- **Show the range, not just the page.** "76–100 of 1,284" tells the user how big the set is and whether their filter did anything. "Page 4" tells them almost nothing.
- **Keep the user near the same records when the page size changes.** Jumping to page 1 because they switched from 25 to 50 loses their place. Recompute the page from the first visible record instead.
- **Move focus to the results, not the pager.** After a page change the user wants the new rows. Focus the results region and announce the range, or a keyboard user is left at the bottom with no idea anything happened.

## Don’t

- **Do not render every page number.** Five hundred targets is not navigation. Truncation keeps the control a fixed width, so Next stays where the pointer expects it on every page.
- **Do not use infinite scroll for a working list.** It breaks the footer, breaks browser back, and makes a position impossible to bookmark or describe. Fine for a feed; wrong for anything a user works through.
- **Do not remove Prev and Next at the ends.** Removing them re-flows every number sideways at exactly the moment the user has arrived at page 1 or the last page. Disable them in place.
- **Do not offer page numbers over a cursor API.** The control promises a jump to page 40 that the backend cannot deliver, and the first time someone tries it the product looks broken rather than the API.

## Accessibility

- The current page must be distinguishable from the rest by more than a tint — it carries a fill and an inverted label, so the state survives grayscale.
- Disabled arrows may use the disabled tone; they are not targets. Idle page numbers are targets and owe 4.5:1.
- The ellipsis is decorative and aria-hidden, so it is exempt — which is only true because it is genuinely not interactive.
- Key Tab: Stops on Prev, each rendered page, then Next. Truncation is what keeps that from being fifty stops.
- Key Enter / Space: Navigates to that page.
- Key ← / →: Optional shortcut for previous and next when focus is inside the results region — a genuine accelerator for scanning a long set.
- Key Home / End: On a focused pager, jumps to the first or last page.
- `role="navigation"` on The container: With aria-label="Pagination". It is a landmark, so it can be jumped to and skipped.
- `aria-current="page"` on The current page: The current page is not a link. This is what announces "you are here" rather than "go here".
- `aria-label` on Each page target: "Go to page 4". A bare "4" announces as a number with no indication of what it does.
- `aria-live="polite"` on The range summary: Announces "Showing 76 to 100 of 1,284" after a page change, which is the only feedback a screen-reader user gets.
- `aria-disabled` on Prev on page 1, Next on the last: Keeps them in the tab order and in place, so nothing shifts at the ends of the set.
- Focus: After a page change, move focus to the results region — with tabindex="-1" — not back to the pager. The user asked for new rows, so put them at the top of the reading order. Never leave focus on a button that has just become disabled.
- The landmark announces as "Pagination, navigation", so it can be skipped in one gesture.
- The live region must fire after the new results land, not when the request starts, or the announced range is the old one.
- For load-more, announce the delta as well as the total: "20 more loaded, 40 of 68 showing".
- Touch: Page targets grow to 44px on coarse pointers, which usually means dropping to zero siblings and showing only Prev, the current page, and Next. Numeric pagination is a desktop pattern; on a phone, load-more with a visible count is almost always the better control.

## Notes

- Page state in the component rather than the URL, so refresh and back both lose the position.
- Rendering every page number, producing hundreds of tab stops and a control whose width changes constantly.
- Resetting to page 1 on a page-size change, losing the user’s place for no reason.
- Leaving focus on Next after it becomes disabled on the last page.
- Page numbers over a cursor API, promising a jump the backend cannot perform.
- No live region, so a screen-reader user presses Next and hears nothing at all.
- Infinite scroll on a list with a footer, making the footer permanently unreachable.
- Default to 25 rows. It fills a laptop viewport without scrolling and keeps the response small enough to feel instant.
- Persist the page-size choice per user, not per visit. It is a preference about how someone likes to work.
- Prefetch the next page on hover over Next. It is a cheap request and it makes the most common navigation feel instant.
- Show a skeleton in the existing rows rather than emptying the table. A table that goes blank between pages reads as an error.
- Reset to page 1 when a filter changes — but say so, because silently jumping is disorienting when the user was on page 12.
- Offset pagination gets slower as the offset grows: OFFSET 100000 makes the database walk 100,000 rows. Cursors are constant-time, which is the real reason large systems use them.
- Cache the total count separately and refresh it less often. COUNT(*) over a filtered set is frequently more expensive than the page query itself.
- Prefetch exactly one page ahead. Prefetching five is a lot of wasted work for a user who was going to stop at page 2.
- Keep the previous page rendered while the next loads, and swap in one commit. A blank frame between pages is perceived as slower than the same wait with stale rows.
