# App Bar

The persistent bar across the top of a screen. It holds three things: the way into navigation, what you are looking at, and the few actions that apply everywhere in the product. Anything belonging to the current screen goes below it.

Also called: Top App Bar.

## Sizes

| Size | Height | Padding | Type | Touch | Use |
| --- | --- | --- | --- | --- | --- |
| Desktop | 64px | 40px gutter | 18px title | — | Container ≥ 640px. Three utilities plus the account. The row caps at 76rem and centers with the content column beneath it. |
| Tablet | 64px | 40px gutter | 18px title | 44px tall | The same row as desktop — the bar has one breakpoint, not three. What changes is the pointer: coarse input grows the targets, width does not. |
| Mobile | 56px | 24px gutter | 16px title | 44px tall | Container < 640px. Two utilities plus the account; anything further moves into a menu. Navigation is a trigger, never a visible row of destinations. |
| Full bleed | 64 / 56px | 8px gutter | — | — | No content cap. For editor and tool chrome that owns the whole window — wrong for a bar heading a document column. |

## Parts

- **Row height** (64px · 56px compact): Drops to 56px below a 640px CONTAINER, not viewport — the bar reflows on its own width, so one inside a 390px panel is compact for the same reason one in a 390px window is. 56px is the smallest row that still holds a 44px target with room around it, which is why it is the near-universal phone height.
- **Slot 1 — leading** (36px control, always present): The way out: a navigation trigger, a back arrow, or nothing. It holds its track when empty, which is what keeps the brand from moving between screens.
- **Slot 2 — brand or title** (--text-h3 · --text-h4 compact): Mark plus product name, or the screen title. The mark is the one thing in the bar allowed to carry the accent. min-w-0 on this track is what makes the title truncate instead of shoving the actions off the end.
- **Slot 3 — actions** (2px gap between controls): Global utilities only. Three fit comfortably at desktop width and two below 640px; past that, move the rest into a menu rather than shrinking the controls.
- **Slot 4 — account** (6px separation): The signed-in person, set apart by a gap wider than the 2px between utilities. That gap is the whole statement: the account is not the fourth action. Avatar and chevron are one button, so the disclosure never becomes a separate 24px target.
- **Gutter and content cap** (From Grid & Layout): The bar reads --ds-layout-gutter (24px), --ds-layout-gutter-lg (40px) and --ds-layout-container (76rem) — the same three values the page under it uses, which is what lines the brand up with the first column of content. Full-bleed gives both up: right for editor chrome, wrong for a bar heading a document.

## Do

- **Let the title truncate; keep the actions.** The brand track is min-w-0 so it gives way first. A title that wraps makes the bar two rows tall and moves every control below the fold; a title that pushes the actions off the end loses them silently. One line, an ellipsis, and the full string in the accessible name.
- **Name every icon-only control.** An icon with no accessible name is announced as "button" and nothing else. IconButton makes `label` required for exactly this reason, and the name is the words a person would say — "Notifications", not "bell".
- **Keep it to actions that apply everywhere.** Search, notifications, help, account. If an action only makes sense on one screen, it belongs to that screen — in a Toolbar, or beside the thing it acts on. The bar is the one row that does not change, and every screen-specific control put in it takes that away.
- **Choose elevation or a border, not both.** They answer the same question — where does the bar end and the page begin — and doing both draws a shadow under a line, which reads as a seam. Flat while the page is at the top and elevated once it scrolls is the usual pairing; a hairline is the quieter alternative for a dense tool.
- **Put the logo at the top left, linked to the front page.** People failed to get back to the front page about six times as often when the logo was centered.
- **Keep a sticky bar small, or let it go.** It takes reading space on every screen, most of all on a phone. If it returns on scrolling up, slide it in over about 300ms.
- **On a website, show four or fewer links on a phone.** Past that, use a button labeled Menu. An app uses bottom navigation instead.

## Don’t

- **Do not put page controls in the bar.** Filters, sort, save, export, view switches. They belong to one screen, and putting them in the row that is meant to be constant means the constant row changes on every navigation — which is the one thing that made it worth its 64px.
- **Do not grow the bar to a second row.** A tab row, a breadcrumb trail or a search field stacked inside the bar makes it two rows tall and gives the brand a second job. Those are separate rows under it, each with its own component and its own alignment to the content column.
- **Do not make the product name the page heading.** The bar is a banner landmark, not the document outline. Marking the brand as an h1 gives every screen in the product the same heading and leaves the actual page title one level down, which is what a screen-reader user navigates by.
- **Do not shrink controls to fit more in.** The fix for a crowded bar is fewer things in it, not smaller ones. Below 36px the glyphs stop being recognizable at a glance and the targets stop clearing the spacing they need — and the utility that got squeezed in was, by definition, the least important one there.

## Accessibility

- Idle glyphs use --ds-fg-muted, which clears 4.5:1 on both --ds-canvas and --ds-surface. Do not drop them to --ds-fg-disabled to make the bar quieter — that token is 2.66:1 and is exempt from contrast rules precisely because nothing readable may use it.
- The focus ring is 2px at 2px offset and must reach 3:1 against both the bar and whatever sits behind it. An elevated bar changes the backdrop, so check the ring in both planes.
- Hover fill alone is not a state for anyone who cannot see it. Every control here also carries a name, and a trigger carries aria-expanded.
- Key Tab: Moves through the bar in reading order: leading, brand link if it is one, each action, then the account. Every control is a real button or link — nothing in the bar is reachable only by pointer.
- Key Enter / Space: Activates the focused control. A trigger opens its panel and moves focus into it.
- Key Escape: Closes a panel opened from the bar and returns focus to the trigger that opened it — not to the top of the document.
- Key Tab (first stop): A skip link before the bar jumps past it to the main content. Without one, every keyboard user crosses four to six controls on every page load.
- `role="banner"` on <header>: One per page. It is the landmark screen-reader users jump to for the product-level controls, and a second one makes both ambiguous.
- `aria-label` on Icon-only buttons: Required. The name is what the control does — "Open navigation", "Notifications", "Account menu, Ada Lovelace".
- `aria-expanded + aria-controls` on The navigation trigger: Says whether the panel is open and which element it is. Without the pair the button announces the same thing before and after it works.
- `aria-haspopup` on The account control: "menu" when it opens a menu. It tells the user a press opens something rather than navigating.
- `aria-current="page"` on A link in the bar to the current screen: Only if the bar carries destinations at all. Color alone does not say "you are here".
- Focus: The ring is never removed, only restyled: 2px at 2px offset, on every control including the brand. A sticky bar also hides whatever the browser scrolls a focused element to, so the scroll container needs scroll-padding-top equal to the bar height — without it, tabbing into the page puts focus under the bar.
- The bar is a banner landmark, so it is announced as a region and can be skipped as one. Keep it that way: a <div> with a class named "app-bar" is invisible to that navigation.
- The product name is not the page heading. The screen names itself in <main>, with one h1 per page.
- A count on a notification icon must be in the accessible name — "Notifications, 3 unread" — not only in a badge. A badge is a picture of a number.
- Touch: Controls are 36×36 and the pointer target is extended to 44px tall on coarse pointers, which clears the 24×24 that WCAG 2.5.8 requires at AA with room to spare. The extension is the control's own width, so adjacent targets never overlap and the 2px visual gap is safe. For a touch-first product, use the lg size instead — 44×44 in a 64px row — rather than adding margin between smaller controls.

## Notes

- Hiding the bar on scroll down and revealing it on scroll up. It saves 64px and costs the user the one row they expected to be constant — and on a short page it can make the bar unreachable without scrolling.
- Using a fixed pixel width for the content cap instead of the layout token, so the brand sits a few pixels away from the column it is supposed to head.
- Icon-only controls with a `title` and no accessible name. A tooltip is not a name: it never reaches a screen reader and never appears on touch.
- A bar that becomes two rows on a phone. That is the width where there is least room for it, and it is usually a sign that screen-level controls got in.
- Flat at the top of the scroll, elevated once the page moves. It is the cheapest way to say "there is more above" and it costs one scroll listener and a 160ms transition.
- Center the title only when the bar has nothing else to hold. With a trigger on one side and three utilities on the other, a centered title is off-center against its own slots on every screen where the two sides differ in width.
- On a phone, a back arrow and a screen title are usually more useful than the brand. The brand is already established once; where you are is the question the bar is being asked.
- Count the controls before adding one. Four global utilities plus an account is where a bar starts reading as a toolbar, and the fourth is almost always a candidate for the account menu.
- Elevation on scroll should be driven by an IntersectionObserver on a sentinel element, not a scroll handler that runs on every frame.
- The bar is sticky, not fixed: sticky stays inside the document flow, so nothing below it needs a matching top offset that can drift out of sync with the height.
- Transition background-color and box-shadow only. Animating the height reflows every frame and makes the whole page jump as the bar changes size.

## Sources

- [Nielsen Norman: centered logos](https://www.nngroup.com/articles/centered-logos/)
- [Nielsen Norman: sticky headers](https://www.nngroup.com/articles/sticky-headers/)
