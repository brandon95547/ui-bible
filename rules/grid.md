# Grid & Layout

A 12-column fluid grid, a 16–24px gutter, and hard caps on how wide content is allowed to get. Layout is the frame; everything else hangs off it.

Also called: Container, Stack, Flex.

## Sizes

| Size | Padding | Gap | Max width | Use |
| --- | --- | --- | --- | --- |
| Mobile | 24px | 16px | <640px | 4 columns. Single column content, stacked cards, bottom navigation. |
| Tablet | 32px | 16px | 640–1023px | 8 columns. Two-up cards, collapsible sidebar. |
| Laptop | 40px | 24px | 1024–1279px | 12 columns. Persistent sidebar, three-up cards. |
| Desktop | 40px | 24px | 1280–1535px | 12 columns plus the right rail. |
| Wide | 40px | 24px | ≥1536px | Container caps at 76rem and centers. Do not keep stretching. |

## Parts

- **Gutter** (24px mobile · 40px desktop): The page’s outer padding. On a phone, use 24px for pages people read and websites, and 16px for app screens and lists, where every pixel of a row counts. Pick one per product.
- **Column** (1fr): Fluid, never fixed. A fixed column width means a fixed breakpoint set, and the layout breaks at every size you did not test.
- **Gap** (16px · 24px on wide): Must be smaller than the gutter, or the outer columns look detached from the page and the grid stops reading as a unit.
- **Container max** (76rem): In rem, so it scales with the root font size. Past about 1216px, extra width adds eye travel without adding information.
- **Prose max** (68ch): A separate cap, in ch, applied to text blocks inside a wide container. Layout width and reading width are different problems.

## Do

- **Cap the container and center it.** On a 2560px monitor an uncapped layout puts the navigation and the primary action a foot apart. Capping is not wasted space; it is a reading distance.
- **Let collections reflow with auto-fill.** One declaration replaces four media queries and stays correct at sizes you never tested — including inside a resized panel, where media queries do not apply at all.
- **Use container queries for reusable components.** A card in a 300px sidebar and the same card in a 900px main column need different layouts. Media queries only know the viewport; container queries know the space the component is actually in.
- **Use logical properties.** padding-inline and margin-block mirror automatically in RTL locales. padding-left does not, and you find out when someone opens the Arabic build.
- **Choose auto-fill or auto-fit on purpose.** auto-fill keeps a lone card its normal size. auto-fit stretches it across the row. Use auto-fill for collections, and auto-fit only when a few items should fill the space.
- **Write the HTML in phone order.** One column is simply the order of the HTML. Columns are added on top of it. If the phone order is wrong, change the HTML.

## Don’t

- **Do not nest grids more than two deep.** Every level makes the final position of an element harder to predict and harder to debug. Past two, use flex inside the cell.
- **Do not set fixed heights on content containers.** It fails the WCAG text-spacing override, it fails localization, and it fails the moment a string is longer than the one you designed with.
- **Do not use absolute positioning for layout.** Absolutely positioned elements are removed from flow, so nothing around them can respond. It works at exactly one viewport size and breaks at every other.
- **Do not let prose fill a wide container.** A 1200px-wide paragraph is roughly 190 characters per line. The eye loses its place on almost every return sweep.

## Accessibility

- Layout does not carry contrast requirements, but any visible boundary between regions must reach 3:1 if it is the only thing separating them.
- Key Tab: Follows DOM order, not visual order. CSS Grid can reorder visually — if it does, the keyboard path no longer matches what is on screen.
- Key Skip link: The first focusable element must jump past the navigation to the main content.
- `<main>, <nav>, <aside>` on Grid regions: Landmarks let screen-reader users jump between regions the same way sighted users jump with their eyes.
- `aria-label` on Multiple <nav> elements: A page with a sidebar and breadcrumbs has two navs; each needs a distinguishing label.
- `order / grid-area` on Any reordering: Visual reordering that does not match DOM order is a WCAG 1.3.2 failure. Change the DOM instead.
- Focus: Focus must remain visible inside scrollable grid areas. A sticky header can cover a focused element — scroll-padding-top on the scroll container fixes it.
- Landmarks are the primary navigation mechanism for screen-reader users. A page built entirely from divs offers no way to skip anything.
- display: contents on a grid item removes it from the accessibility tree in some browser and AT combinations. Avoid it on anything semantic.
- Touch: Content must reflow at 320px CSS width with no horizontal scrolling. Test at 320 × 256, which is 1280 × 1024 at 400% zoom — the actual WCAG requirement.

## Notes

- Forgetting min-w-0, so a long unbroken string makes a grid track overflow its container and produces a horizontal scrollbar on the whole page.
- Using vh for the app shell, so on iOS the bottom of the layout sits under the browser toolbar.
- Reordering with CSS so the visual order and the tab order disagree. It is a real accessibility failure, not a nitpick.
- Setting overflow: hidden on a grid parent to hide an overflow bug instead of fixing the track sizing. The content is still there, just unreachable.
- min-w-0 on grid and flex children that contain text. The default min-width: auto prevents shrinking below content size and is responsible for most mystery overflows.
- Use dvh instead of vh for full-height layouts. vh does not account for the collapsing browser chrome on mobile, so the page is always slightly too tall.
- Prefer subgrid for aligning content across sibling cards. It is the only way to make three cards with different-length titles align their footers.
- Design the 320px and the 1920px cases first. Everything in between is interpolation; the extremes are where layouts actually break.
- Which layout to use for a whole page, and how many panes fit, is on Building a Page.
- An index table with many columns may go wider than 76rem. Nothing else should.
- CSS Grid layout is fast, but a grid with thousands of implicit rows is not. Virtualize long lists rather than letting the grid create 10,000 tracks.
- Container queries require container-type, which creates a containment context and a new layout boundary. That is usually a performance win, but it disables percentage-based heights inside.
- Avoid layouts that depend on JavaScript measurement. Every measure-then-style cycle is a forced synchronous layout, and they compound during resize.
- content-visibility: auto on long sections skips layout and paint for offscreen content — often the single biggest win on a long documentation page.
