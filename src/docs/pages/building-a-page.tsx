import * as React from 'react'
import { cn } from '@/lib/cn'
import { Button } from '@/ui/Button'
import { Badge } from '@/ui/Display'
import { Knob, KnobSelect, PreviewStage, defineDoc } from '../framework/kit'

/* A page drawn as labeled boxes. Placement is the subject, so nothing else is. */
function Box({ label, tone, className }: { label: string; tone?: 'main' | 'action'; className?: string }) {
  return (
    <div
      className={cn(
        'flex min-h-11 items-center justify-center rounded-[var(--radius-sm)] border px-2 text-center text-caption',
        tone === 'main'
          ? 'border-[var(--ds-accent-border)] bg-[var(--ds-accent-subtle)] text-[var(--ds-accent-text)]'
          : tone === 'action'
            ? 'border-transparent bg-[var(--ds-accent)] text-[var(--ds-accent-fg)]'
            : 'border-[var(--ds-border-subtle)] bg-[var(--ds-surface)] text-[var(--ds-fg-muted)]',
        className,
      )}
    >
      {label}
    </div>
  )
}

const LAYOUTS = ['list page', 'record page', 'settings', 'list + detail', 'feed'] as const
const WIDTHS = ['phone', 'tablet', 'laptop'] as const
type Layout = (typeof LAYOUTS)[number]
type Width = (typeof WIDTHS)[number]

const FRAME: Record<Width, string> = { phone: 'max-w-[17rem]', tablet: 'max-w-[32rem]', laptop: 'max-w-full' }

function Body({ layout, width }: { layout: Layout; width: Width }) {
  const phone = width === 'phone'
  const wide = width === 'laptop'
  switch (layout) {
    case 'list page':
      return (
        <>
          <Box label={phone ? 'Search · Filters' : 'Search · 2–3 filters · More filters'} />
          <Box label={phone ? 'One card per record' : 'Table: name · status · actions'} tone="main" className="h-40" />
        </>
      )
    case 'record page':
      return (
        <div className={cn('grid gap-4', !phone && 'grid-cols-[2fr_1fr]')}>
          <Box label="What defines it" tone="main" className="h-40" />
          <Box label="Status, dates, owner" className={phone ? '' : 'h-24'} />
        </div>
      )
    case 'settings':
      return (
        <>
          {['Profile', 'Billing'].map((g) => (
            <div key={g} className={cn('grid gap-4', !phone && 'grid-cols-[2fr_5fr]')}>
              <Box label={`${g}: what it is for`} />
              <Box label={`${g} controls`} tone="main" className="h-20" />
            </div>
          ))}
        </>
      )
    case 'list + detail':
      return wide ? (
        <div className="grid grid-cols-[14rem_1fr] gap-4">
          <Box label="List, open item marked" className="h-48" />
          <Box label="The open item" tone="main" className="h-48" />
        </div>
      ) : (
        <Box label="The list. Tapping a row opens it as its own page" tone="main" className="h-48" />
      )
    case 'feed':
      return (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-4">
          {Array.from({ length: wide ? 8 : 4 }, (_, i) => (
            <Box key={i} label={`Item ${i + 1}`} tone="main" className="h-20" />
          ))}
        </div>
      )
  }
}

function Playground() {
  const [layout, setLayout] = React.useState<Layout>('list page')
  const [width, setWidth] = React.useState<Width>('laptop')
  return (
    <PreviewStage
      label="Page layouts"
      center={false}
      minHeight={360}
      allowResize={false}
      controls={
        <>
          <Knob label="Layout">
            <KnobSelect value={layout} onChange={setLayout} options={LAYOUTS} />
          </Knob>
          <Knob label="Screen">
            <KnobSelect value={width} onChange={setWidth} options={WIDTHS} />
          </Knob>
        </>
      }
    >
      <div className={cn('mx-auto flex w-full gap-4', FRAME[width])}>
        {width !== 'phone' && (
          <Box label={width === 'laptop' ? 'Sidebar' : 'Rail'} className={width === 'laptop' ? 'w-28 shrink-0' : 'w-14 shrink-0'} />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex items-center gap-2">
            <Box label="Title" className="flex-1" />
            <Box label="One main action" tone="action" className="shrink-0" />
          </div>
          <Body layout={layout} width={width} />
          {width === 'phone' && <Box label="Bottom navigation" />}
        </div>
      </div>
    </PreviewStage>
  )
}

export default defineDoc({
  meta: {
    id: 'building-a-page',
    title: 'Building a Page',
    tagline:
      'Any page, in the order to work on it: what it is for, what goes first, which layout, one main action, then real content at every width.',
  },

  preview: {
    render: <Playground />,
    examples: [
      {
        id: 'header',
        title: 'The page header',
        description:
          'The same header on every page: a link up, the title with its status, then the actions. Titles wrap; they are never cut.',
        render: (
          <PreviewStage center={false} minHeight={0} allowResize>
            <div className="flex w-full flex-col gap-2">
              <a href="#/building-a-page" className="w-fit text-body-sm text-[var(--ds-accent-text)] underline-offset-4 hover:underline">
                Orders
              </a>
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <div className="flex min-w-0 flex-wrap items-center gap-3">
                  <h3 className="text-h2 text-[var(--ds-fg)]">Order 1042</h3>
                  <Badge tone="success">Paid</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="secondary">Refund</Button>
                  <Button>Send receipt</Button>
                </div>
              </div>
            </div>
          </PreviewStage>
        ),
      },
    ],
  },

  tables: [
    {
      id: 'order-of-work',
      title: 'The order to work in',
      description: 'Each step settles something the next one depends on. Most weak pages skipped the first three.',
      columns: ['Step', 'Do this', 'It is done when'],
      rows: [
        ['1. Name the job', 'Write one sentence: who opens this page, and what they leave having done.', 'The sentence has one verb.'],
        ['2. List the content', 'Write everything in the order a phone would show it, most important first. That is also the HTML order.', 'Reading the list top to bottom makes sense with no design at all.'],
        ['3. Pick the layout', 'Match how the parts relate to a row in the next table.', 'You can name the layout.'],
        ['4. Choose the main action', 'One filled button per screen. Everything else is quieter.', 'Someone squinting at the page finds the button.'],
        ['5. Add the header', 'Link up, title and status, actions. The same on every page.', 'It matches the other pages in the product.'],
        ['6. Set widths and gaps', 'Page margin, column widths and gaps from Grid and Spacing.', 'Everything lines up on a few shared edges.'],
        ['7. Use real content', 'The longest name, no items, one item, and hundreds.', 'Nothing is cut off, and one item does not look broken.'],
        ['8. Look at every width', 'Follow the list in Design Review.', 'Every row there passes.'],
      ],
    },
    {
      id: 'pick-a-layout',
      title: 'Pick the layout',
      description: 'Choose by how the parts relate to each other, not by what looks good empty.',
      columns: ['When', 'Use', 'Laptop and up', 'Phone'],
      rows: [
        ['The parts are many records of one kind', 'List page', 'Header, then search and filters, then the table at full page width.', 'One card per record.'],
        ['The page is about one record', 'Record page', 'Two columns, 2/3 and 1/3: what defines it on the left, status and dates on the right.', 'One column. Status goes under the title.'],
        ['People open many items, one after another', 'List and detail', 'List of 320 to 360px beside the open item, which is marked in the list.', 'The list is one page and the item is another. Back returns to the same place in the list.'],
        ['Side content means nothing without the main content', 'Supporting pane', 'About 70/30. Use it for comments, tool settings or filters.', 'Below the content, or in a bottom sheet.'],
        ['Many equal things to browse', 'Feed', 'As many equal columns as fit, each at least 11rem wide. A lead item may span the row.', 'One or two columns.'],
        ['Options that rarely change', 'Settings page', 'Groups stacked, 2/7 for the name and reason, 5/7 for the controls.', 'The name above its controls.'],
        ['One thing to fill in', 'Form page', 'One column, 36rem at most. Buttons under the fields, on their left edge.', 'The same, with full-width buttons.'],
        ['Text to read', 'Reading page', 'One column of 68 characters. Never let text fill the screen.', 'The same column, with a 24px margin.'],
        ['The public face of a business', 'Front page', 'See Front Page.', 'See Front Page.'],
      ],
    },
    {
      id: 'panes',
      title: 'How much fits side by side',
      description:
        'Count the room left after the sidebar, not the window. A 1024px window with a 268px sidebar and two 40px margins leaves 676px.',
      columns: ['Window', 'Navigation', 'Content'],
      rows: [
        ['Under 640px', 'Bottom bar or menu', 'One column.'],
        ['640 to 1023px', 'Rail with an icon and a label', 'One column, or two when both are short.'],
        ['1024 to 1279px', 'Sidebar, or the rail when the page needs two panes', 'Two panes with the rail. One wide column with the full sidebar.'],
        ['1280px and up', 'Sidebar', 'Two panes. A third only if it still leaves 600px for the main one.'],
        ['Under 480px tall', 'Unpinned', 'One pane. Let headers and footers scroll away: a phone on its side has almost no height.'],
      ],
    },
    {
      id: 'where-actions-go',
      title: 'Where an action goes',
      description: 'An action sits beside the thing it changes. Where it sits tells people what it will affect.',
      columns: ['It changes', 'Put it', 'Example'],
      rows: [
        ['The whole page or record', 'In the page header, on the right. One filled button, the rest quieter, extras in a More menu.', 'Send receipt'],
        ['The whole list', 'In the page header if it creates something, or in the bar above the list.', 'New order, Export'],
        ['The selected rows', 'In the bar that replaces the filters while something is selected.', 'Archive 3 orders'],
        ['One row', 'In the last column, always in view. One or two buttons, or a menu for three or more.', 'Edit'],
        ['One section or card', 'In that card’s own header.', 'Edit address'],
        ['What was just typed', 'Under the last field, on the left edge of the fields.', 'Save changes'],
      ],
    },
  ],

  do: [
    {
      title: 'Give every page its own title and language',
      why: 'The title names the tab, the bookmark and the search result, and a screen reader says it first. Put the specific words first, in about 40 to 60 characters, and change it on every view of a single-page app. Set lang on the html element.',
    },
    {
      title: 'Line things up on a few shared edges',
      why: 'People read alignment as belonging. Items of equal rank share an edge, and only something subordinate is indented. More than three left edges in one column needs a reason.',
    },
    {
      title: 'Keep people’s place when the layout changes',
      why: 'Turning a tablet or resizing a window must keep the scroll position, typed text, the open item and playback. Swapping a table for cards often rebuilds the page and wipes a half-filled form.',
    },
    {
      title: 'Hold room for whatever arrives late',
      why: 'Ads, embeds, banners and slow panels push the page down under a finger. Give each a height from the first paint, and keep that height if it never comes. The target is a layout shift score of 0.1 or less.',
    },
  ],

  dont: [
    {
      title: 'Do not stretch a phone layout',
      why: 'A button or field a thousand pixels wide is the clearest sign nobody designed the large screen. Buttons fit their label, fields fit their answer, and sheets stop at 640px.',
      render: <div className="grid h-9 w-full place-items-center rounded-[var(--radius-md)] bg-[var(--ds-danger-subtle)] text-caption text-[var(--ds-danger-text)]">Save</div>,
    },
    {
      title: 'Do not put a side panel’s links above the content on a phone',
      why: 'The easy collapse stacks the sidebar first and pushes the page itself off the screen. Turn it into a menu, a sheet, or a page of its own.',
    },
    {
      title: 'Do not mix densities on one page',
      why: 'A tight table under roomy cards reads as two products. Choose loose or tight for the job, and keep it to the bottom of the page.',
    },
    {
      title: 'Do not insert content above what someone is reading',
      why: 'The page moves and they lose the line. Offer a “New items” button, or load more at the end.',
    },
  ],

  a11y: {
    criteria: [
      { id: '1.3.2', name: 'Meaningful Sequence', level: 'A' },
      { id: '2.4.2', name: 'Page Titled', level: 'A' },
      { id: '2.4.5', name: 'Multiple Ways', level: 'AA' },
      { id: '3.1.1', name: 'Language of Page', level: 'A' },
      { id: '3.2.6', name: 'Consistent Help', level: 'A' },
    ],
    contrast: ['Status in the header needs words as well as color.'],
    keyboard: [
      { keys: 'Tab', does: 'Follows the order of the HTML, which is the order the phone shows. Never reorder with CSS.' },
      { keys: 'Tab, first press', does: 'Reaches a “Skip to content” link.' },
    ],
    aria: [
      { attr: '<header> <nav> <main> <footer>', on: 'The page regions', note: 'One main per page. Two navs each need their own name.' },
      { attr: '<h1>', on: 'The page title', note: 'Exactly one. Sections below it are h2.' },
      { attr: 'lang', on: 'The html element, and any passage in another language', note: 'It chooses the pronunciation.' },
    ],
    focus: 'In a single-page app, move focus to the new page’s h1 after a navigation, or the change goes unannounced.',
    screenReader: [
      'Give people two ways to reach a page: the navigation plus search, a site map, or links from the front page.',
      'If help or contact appears on several pages, keep it in the same place on each.',
    ],
    touch: 'On a phone, the main action goes within reach of the thumb, 48px tall.',
  },

  code: {
    usage: {
      lang: 'html',
      caption: 'Written in phone order. The columns are added on top of it.',
      code: `<!doctype html>
<html lang="en">
<title>Order 1042 – Acme</title>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <nav aria-label="Main">…</nav>
  <main id="main" class="page">
    <header class="page-header">
      <a href="/orders">Orders</a>
      <h1>Order 1042</h1>
      <div class="page-actions">…</div>
    </header>
    <div class="record">
      <section>What defines it</section>
      <aside>Status, dates, owner</aside>
    </div>
  </main>
</body>
</html>`,
    },
    css: {
      lang: 'css',
      code: `.page { container-type: inline-size; padding-inline: 16px; max-inline-size: 76rem; margin-inline: auto; }
@media (min-width: 40rem) { .page { padding-inline: 40px; } }

/* The page's own width decides, so an open sidebar is already counted. */
.record { display: grid; gap: 24px; }
@container (min-width: 42rem) {
  .record { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
}

.page-header h1 { overflow-wrap: anywhere; }        /* wraps, never cut */
.page-actions { display: flex; flex-wrap: wrap; gap: 8px; }`,
    },
  },

  notes: {
    tips: [
      'Title a list page with the plural of what it holds: Orders, not Order list.',
      'Use one layout for creating and editing a record. People learn it once.',
      'A record page may offer Previous and Next. Every page with a parent links to it.',
      'With list and detail, show “Choose an item” in the empty side, never a blank half.',
    ],
    mistakes: [
      'Designing the page empty, then finding out what a real name does to it.',
      'Checking a page with the sidebar closed.',
      'Fetching different data for each screen size. Fetch once and let the layout show less.',
    ],
  },

  sources: [
    { name: 'Android: canonical layouts', url: 'https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts' },
    { name: 'web.dev: macro layouts', url: 'https://web.dev/learn/design/macro-layouts' },
    { name: 'web.dev: optimize layout shift', url: 'https://web.dev/articles/optimize-cls' },
    { name: 'Shopify: app layout', url: 'https://shopify.dev/docs/apps/design/layout' },
    { name: 'Atlassian: page header', url: 'https://atlassian.design/components/page-header/usage' },
    { name: 'Primer: layout', url: 'https://primer.style/product/getting-started/foundations/layout/' },
    { name: 'Apple: layout', url: 'https://developer.apple.com/design/human-interface-guidelines/layout' },
    { name: 'W3C: page titled', url: 'https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html' },
  ],
})
