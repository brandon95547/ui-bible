# Overflow & Truncation

Every box will one day hold something longer than you planned, on a screen narrower than you tested. Decide what gives way before it does.

Also called: Truncation, Ellipsis.

## Wrap, shorten or fold

Wrapping is the default. Shorten only what people recognize rather than read, and only when the rest is one step away.

| Content | When it does not fit | The full text is |
| --- | --- | --- |
| Page titles, headings, labels | Wrap. Never shorten. | Always showing |
| Errors, banners, dialogs | Wrap. Past two lines, move the buttons below the text. | Always showing |
| Button labels | Use fewer words. A label stays on one line. | Always showing |
| A person’s or product’s name in a list | Wrap to two lines, then shorten at the end. | In the row’s detail |
| File names, IDs, links | Shorten in the middle. The end is what tells them apart. | On focus, on hover, and by copying |
| Long column headings | Two lines, then shorten. | On focus and on hover |
| Descriptions and comments | Cut after 3 to 5 lines, with a Show more button. | One press away |
| Breadcrumbs | Fold the middle steps into a menu. | In that menu |
| A row of buttons | Move the last ones into a More menu, in the same order. | In that menu |
| Tabs | Let the row scroll, with one tab partly showing. | By scrolling |

## Who gives way in a table

Without a rule, one long email address squeezes every other column, and the buttons go first.

| Column | Width | When space runs out |
| --- | --- | --- |
| Actions | Exactly its buttons | Never shrinks, hides or scrolls away. Pinned to the right. |
| Name or title | Takes the spare room, 10rem at least | Wraps. Pinned to the left if the table scrolls. |
| Status, date, number | Fits its content | Stays on one line. |
| Email, address, notes | May shrink, 8rem at least | Shortens, then leaves the row for its detail. |
| Everything else | Fits its content | Leaves first, least useful first. Its value stays in the row’s detail. |

## What to try to break it with

| Try | Because |
| --- | --- |
| A name of 60 letters with no spaces | It cannot wrap unless you allow it to. |
| Nothing at all, and only one | A blank value or a lone card can look like a fault. |
| A number in the millions | It widens its column for every row. |
| Text one third longer than yours | That is what translation does. |
| Text at 200% | Fixed heights clip it. |
| The sidebar open, at 1024px | About 676px is left for the page. |
| A phone on its side | Pinned bars can cover most of the height. |

## Do

- **Measure the space the thing really gets.** A table beside a sidebar has far less room than the window. Use container queries, so it answers to its own width.
- **Let people’s own words break.** Names, emails and links arrive with no spaces. min-width: 0 lets the box shrink, and overflow-wrap lets the word follow.
- **Show that there is more.** A clean cut at the edge looks like the end. Leave one item partly showing, or fade the edge.
- **Leave at least four letters showing.** And hide at least three. “Qu…” tells nobody anything, and an ellipsis standing for one letter wastes the space it saved.

## Don’t

- **Do not hide the problem with overflow: hidden.** The page stops scrolling sideways and the button is simply gone. No one reports what they cannot see.
- **Do not rely on the title attribute for the rest.** It never appears on touch or from the keyboard. Use a tooltip that opens on focus, or put the value in the detail.
- **Do not set a height on anything that holds text.** Use a minimum height. Larger text and longer languages need the box to grow.
- **Do not shrink the text to make it fit.** The size is already at its smallest useful step. Cut words, wrap, or widen the box.

## Accessibility

- A fade at the edge must not run over text people still need to read.
- Key Tab: Reaches a scrolling box, so the arrow keys can move it. Give it tabindex="0", a role and a name.
- `aria-expanded` on The Show more button: And keep focus on it after it opens.
- Focus: An outline is clipped by overflow: hidden. Leave room for it, or draw it inside.
- Text shortened with CSS is still read in full. Text cut by a script is not.
- Touch: At 320px wide nothing scrolls sideways except a table, a code block or a map, each inside its own box.

## Sources

- [Carbon: overflow content](https://carbondesignsystem.com/patterns/overflow-content/)
- [Primer: data table](https://primer.style/product/components/data-table/guidelines/)
- [Primer: truncate](https://primer.style/product/components/truncate/guidelines/)
- [web.dev: overflow](https://web.dev/learn/css/overflow)
- [W3C: reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
