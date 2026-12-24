# Building a Page

Any page, in the order to work on it: what it is for, what goes first, which layout, one main action, then real content at every width.

Also called: Page Layout, Page Template.

## The order to work in

Each step settles something the next one depends on. Most weak pages skipped the first three.

| Step | Do this | It is done when |
| --- | --- | --- |
| 1. Name the job | Write one sentence: who opens this page, and what they leave having done. | The sentence has one verb. |
| 2. List the content | Write everything in the order a phone would show it, most important first. That is also the HTML order. | Reading the list top to bottom makes sense with no design at all. |
| 3. Pick the layout | Match how the parts relate to a row in the next table. | You can name the layout. |
| 4. Choose the main action | One filled button per screen. Everything else is quieter. | Someone squinting at the page finds the button. |
| 5. Add the header | Link up, title and status, actions. The same on every page. | It matches the other pages in the product. |
| 6. Set widths and gaps | Page margin, column widths and gaps from Grid and Spacing. | Everything lines up on a few shared edges. |
| 7. Use real content | The longest name, no items, one item, and hundreds. | Nothing is cut off, and one item does not look broken. |
| 8. Look at every width | Follow the list in Design Review. | Every row there passes. |

## Pick the layout

Choose by how the parts relate to each other, not by what looks good empty.

| When | Use | Laptop and up | Phone |
| --- | --- | --- | --- |
| The parts are many records of one kind | List page | Header, then search and filters, then the table at full page width. | One card per record. |
| The page is about one record | Record page | Two columns, 2/3 and 1/3: what defines it on the left, status and dates on the right. | One column. Status goes under the title. |
| People open many items, one after another | List and detail | List of 320 to 360px beside the open item, which is marked in the list. | The list is one page and the item is another. Back returns to the same place in the list. |
| Side content means nothing without the main content | Supporting pane | About 70/30. Use it for comments, tool settings or filters. | Below the content, or in a bottom sheet. |
| Many equal things to browse | Feed | As many equal columns as fit, each at least 11rem wide. A lead item may span the row. | One or two columns. |
| Options that rarely change | Settings page | Groups stacked, 2/7 for the name and reason, 5/7 for the controls. | The name above its controls. |
| One thing to fill in | Form page | One column, 36rem at most. Buttons under the fields, on their left edge. | The same, with full-width buttons. |
| Text to read | Reading page | One column of 68 characters. Never let text fill the screen. | The same column, with a 24px margin. |
| The public face of a business | Front page | See Front Page. | See Front Page. |

## How much fits side by side

Count the room left after the sidebar, not the window. A 1024px window with a 268px sidebar and two 40px margins leaves 676px.

| Window | Navigation | Content |
| --- | --- | --- |
| Under 640px | Bottom bar or menu | One column. |
| 640 to 1023px | Rail with an icon and a label | One column, or two when both are short. |
| 1024 to 1279px | Sidebar, or the rail when the page needs two panes | Two panes with the rail. One wide column with the full sidebar. |
| 1280px and up | Sidebar | Two panes. A third only if it still leaves 600px for the main one. |
| Under 480px tall | Unpinned | One pane. Let headers and footers scroll away: a phone on its side has almost no height. |

## Where an action goes

An action sits beside the thing it changes. Where it sits tells people what it will affect.

| It changes | Put it | Example |
| --- | --- | --- |
| The whole page or record | In the page header, on the right. One filled button, the rest quieter, extras in a More menu. | Send receipt |
| The whole list | In the page header if it creates something, or in the bar above the list. | New order, Export |
| The selected rows | In the bar that replaces the filters while something is selected. | Archive 3 orders |
| One row | In the last column, always in view. One or two buttons, or a menu for three or more. | Edit |
| One section or card | In that card’s own header. | Edit address |
| What was just typed | Under the last field, on the left edge of the fields. | Save changes |

## Do

- **Give every page its own title and language.** The title names the tab, the bookmark and the search result, and a screen reader says it first. Put the specific words first, in about 40 to 60 characters, and change it on every view of a single-page app. Set lang on the html element.
- **Line things up on a few shared edges.** People read alignment as belonging. Items of equal rank share an edge, and only something subordinate is indented. More than three left edges in one column needs a reason.
- **Keep people’s place when the layout changes.** Turning a tablet or resizing a window must keep the scroll position, typed text, the open item and playback. Swapping a table for cards often rebuilds the page and wipes a half-filled form.
- **Hold room for whatever arrives late.** Ads, embeds, banners and slow panels push the page down under a finger. Give each a height from the first paint, and keep that height if it never comes. The target is a layout shift score of 0.1 or less.

## Don’t

- **Do not stretch a phone layout.** A button or field a thousand pixels wide is the clearest sign nobody designed the large screen. Buttons fit their label, fields fit their answer, and sheets stop at 640px.
- **Do not put a side panel’s links above the content on a phone.** The easy collapse stacks the sidebar first and pushes the page itself off the screen. Turn it into a menu, a sheet, or a page of its own.
- **Do not mix densities on one page.** A tight table under roomy cards reads as two products. Choose loose or tight for the job, and keep it to the bottom of the page.
- **Do not insert content above what someone is reading.** The page moves and they lose the line. Offer a “New items” button, or load more at the end.

## Accessibility

- Status in the header needs words as well as color.
- Key Tab: Follows the order of the HTML, which is the order the phone shows. Never reorder with CSS.
- Key Tab, first press: Reaches a “Skip to content” link.
- `<header> <nav> <main> <footer>` on The page regions: One main per page. Two navs each need their own name.
- `<h1>` on The page title: Exactly one. Sections below it are h2.
- `lang` on The html element, and any passage in another language: It chooses the pronunciation.
- Focus: In a single-page app, move focus to the new page’s h1 after a navigation, or the change goes unannounced.
- Give people two ways to reach a page: the navigation plus search, a site map, or links from the front page.
- If help or contact appears on several pages, keep it in the same place on each.
- Touch: On a phone, the main action goes within reach of the thumb, 48px tall.

## Notes

- Designing the page empty, then finding out what a real name does to it.
- Checking a page with the sidebar closed.
- Fetching different data for each screen size. Fetch once and let the layout show less.
- Title a list page with the plural of what it holds: Orders, not Order list.
- Use one layout for creating and editing a record. People learn it once.
- A record page may offer Previous and Next. Every page with a parent links to it.
- With list and detail, show “Choose an item” in the empty side, never a blank half.

## Sources

- [Android: canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)
- [web.dev: macro layouts](https://web.dev/learn/design/macro-layouts)
- [web.dev: optimize layout shift](https://web.dev/articles/optimize-cls)
- [Shopify: app layout](https://shopify.dev/docs/apps/design/layout)
- [Atlassian: page header](https://atlassian.design/components/page-header/usage)
- [Primer: layout](https://primer.style/product/getting-started/foundations/layout/)
- [Apple: layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [W3C: page titled](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)
