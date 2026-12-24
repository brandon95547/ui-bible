import * as React from 'react'
import { MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button } from '@/ui/Button'
import { Badge } from '@/ui/Display'
import { Knob, KnobToggle, PreviewStage, defineDoc } from '../framework/kit'

const PEOPLE = [
  { name: 'Ana Ruiz', email: 'ana@example.com', status: 'Active' },
  { name: 'Bartholomew Featherstonehaugh-Wellington', email: 'bartholomew.featherstonehaugh@longcompanyname.example.com', status: 'Invited' },
]

/* The bug that started this page, and its fix, on the same data. */
function Demo() {
  const [fixed, setFixed] = React.useState(true)
  return (
    <PreviewStage
      label="Drag the edge to narrow it"
      center={false}
      minHeight={0}
      allowResize
      controls={
        <Knob label="Rows">
          <KnobToggle checked={fixed} onChange={setFixed} label={fixed ? 'Built to shrink' : 'Built for short names'} />
        </Knob>
      }
    >
      <ul className="w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--ds-border-subtle)] bg-[var(--ds-surface)]">
        {PEOPLE.map((p) => (
          <li
            key={p.name}
            className="flex items-center gap-4 border-b border-[var(--ds-border-subtle)] px-4 py-3 last:border-0"
          >
            <div className={cn(fixed ? 'min-w-0 flex-1' : 'w-[34rem] shrink-0')}>
              <p className={cn('text-label text-[var(--ds-fg)]', fixed && '[overflow-wrap:anywhere]')}>{p.name}</p>
              <p className={cn('text-body-sm text-[var(--ds-fg-muted)]', fixed && '[overflow-wrap:anywhere]')}>{p.email}</p>
            </div>
            <span className="shrink-0"><Badge>{p.status}</Badge></span>
            <Button size="sm" variant="secondary" iconOnly aria-label={`Actions for ${p.name}`} className="shrink-0">
              <MoreHorizontal size={15} />
            </Button>
          </li>
        ))}
      </ul>
    </PreviewStage>
  )
}

export default defineDoc({
  meta: {
    id: 'overflow',
    title: 'Overflow & Truncation',
    tagline:
      'Every box will one day hold something longer than you planned, on a screen narrower than you tested. Decide what gives way before it does.',
  },

  preview: { render: <Demo /> },

  tables: [
    {
      id: 'what-gives',
      title: 'Wrap, shorten or fold',
      description: 'Wrapping is the default. Shorten only what people recognize rather than read, and only when the rest is one step away.',
      columns: ['Content', 'When it does not fit', 'The full text is'],
      rows: [
        ['Page titles, headings, labels', 'Wrap. Never shorten.', 'Always showing'],
        ['Errors, banners, dialogs', 'Wrap. Past two lines, move the buttons below the text.', 'Always showing'],
        ['Button labels', 'Use fewer words. A label stays on one line.', 'Always showing'],
        ['A person’s or product’s name in a list', 'Wrap to two lines, then shorten at the end.', 'In the row’s detail'],
        ['File names, IDs, links', 'Shorten in the middle. The end is what tells them apart.', 'On focus, on hover, and by copying'],
        ['Long column headings', 'Two lines, then shorten.', 'On focus and on hover'],
        ['Descriptions and comments', 'Cut after 3 to 5 lines, with a Show more button.', 'One press away'],
        ['Breadcrumbs', 'Fold the middle steps into a menu.', 'In that menu'],
        ['A row of buttons', 'Move the last ones into a More menu, in the same order.', 'In that menu'],
        ['Tabs', 'Let the row scroll, with one tab partly showing.', 'By scrolling'],
      ],
    },
    {
      id: 'table-widths',
      title: 'Who gives way in a table',
      description: 'Without a rule, one long email address squeezes every other column, and the buttons go first.',
      columns: ['Column', 'Width', 'When space runs out'],
      rows: [
        ['Actions', 'Exactly its buttons', 'Never shrinks, hides or scrolls away. Pinned to the right.'],
        ['Name or title', 'Takes the spare room, 10rem at least', 'Wraps. Pinned to the left if the table scrolls.'],
        ['Status, date, number', 'Fits its content', 'Stays on one line.'],
        ['Email, address, notes', 'May shrink, 8rem at least', 'Shortens, then leaves the row for its detail.'],
        ['Everything else', 'Fits its content', 'Leaves first, least useful first. Its value stays in the row’s detail.'],
      ],
    },
    {
      id: 'try-it',
      title: 'What to try to break it with',
      columns: ['Try', 'Because'],
      rows: [
        ['A name of 60 letters with no spaces', 'It cannot wrap unless you allow it to.'],
        ['Nothing at all, and only one', 'A blank value or a lone card can look like a fault.'],
        ['A number in the millions', 'It widens its column for every row.'],
        ['Text one third longer than yours', 'That is what translation does.'],
        ['Text at 200%', 'Fixed heights clip it.'],
        ['The sidebar open, at 1024px', 'About 676px is left for the page.'],
        ['A phone on its side', 'Pinned bars can cover most of the height.'],
      ],
    },
  ],

  do: [
    {
      title: 'Measure the space the thing really gets',
      why: 'A table beside a sidebar has far less room than the window. Use container queries, so it answers to its own width.',
      render: <code className="font-mono text-caption text-[var(--ds-success-text)]">@container (min-width: 42rem)</code>,
    },
    {
      title: 'Let people’s own words break',
      why: 'Names, emails and links arrive with no spaces. min-width: 0 lets the box shrink, and overflow-wrap lets the word follow.',
      render: <code className="font-mono text-caption text-[var(--ds-success-text)]">overflow-wrap: anywhere</code>,
    },
    {
      title: 'Show that there is more',
      why: 'A clean cut at the edge looks like the end. Leave one item partly showing, or fade the edge.',
    },
    {
      title: 'Leave at least four letters showing',
      why: 'And hide at least three. “Qu…” tells nobody anything, and an ellipsis standing for one letter wastes the space it saved.',
    },
  ],

  dont: [
    {
      title: 'Do not hide the problem with overflow: hidden',
      why: 'The page stops scrolling sideways and the button is simply gone. No one reports what they cannot see.',
    },
    {
      title: 'Do not rely on the title attribute for the rest',
      why: 'It never appears on touch or from the keyboard. Use a tooltip that opens on focus, or put the value in the detail.',
    },
    {
      title: 'Do not set a height on anything that holds text',
      why: 'Use a minimum height. Larger text and longer languages need the box to grow.',
    },
    {
      title: 'Do not shrink the text to make it fit',
      why: 'The size is already at its smallest useful step. Cut words, wrap, or widen the box.',
    },
  ],

  a11y: {
    criteria: [
      { id: '1.4.4', name: 'Resize Text', level: 'AA' },
      { id: '1.4.10', name: 'Reflow', level: 'AA' },
      { id: '1.4.12', name: 'Text Spacing', level: 'AA' },
    ],
    contrast: ['A fade at the edge must not run over text people still need to read.'],
    keyboard: [{ keys: 'Tab', does: 'Reaches a scrolling box, so the arrow keys can move it. Give it tabindex="0", a role and a name.' }],
    aria: [{ attr: 'aria-expanded', on: 'The Show more button', note: 'And keep focus on it after it opens.' }],
    focus: 'An outline is clipped by overflow: hidden. Leave room for it, or draw it inside.',
    screenReader: ['Text shortened with CSS is still read in full. Text cut by a script is not.'],
    touch: 'At 320px wide nothing scrolls sideways except a table, a code block or a map, each inside its own box.',
  },

  code: {
    css: {
      lang: 'css',
      code: `/* A row that survives any name */
.row         { display: flex; align-items: center; gap: 16px; }
.row__text   { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.row__action { flex-shrink: 0; }

/* A table that cannot lose its buttons */
.table-wrap     { container-type: inline-size; overflow-x: auto; }
.cell--actions  { position: sticky; inset-inline-end: 0; width: 1px; white-space: nowrap;
                  background: var(--ds-surface); }
.cell--optional { display: none; }
@container (min-width: 42rem) { .cell--optional { display: table-cell; } }`,
    },
    usage: {
      lang: 'ts',
      caption: 'For a browser test. It fails when a page, or a button on it, goes past the edge.',
      code: `for (const width of [390, 820, 1024, 1280, 1440]) {
  await page.setViewportSize({ width, height: 800 })
  const lost = await page.evaluate(() => {
    const edge = document.documentElement.clientWidth
    const wide = document.documentElement.scrollWidth > edge
    const cut = [...document.querySelectorAll('main button, main a')].filter((el) => {
      const box = el.getBoundingClientRect()
      if (!box.width) return false
      const wrap = el.closest('[data-scrolls]')?.getBoundingClientRect()
      return box.right > (wrap?.right ?? edge) + 1
    })
    return { wide, cut: cut.map((el) => el.textContent) }
  })
  expect(lost).toEqual({ wide: false, cut: [] })
}`,
    },
  },

  sources: [
    { name: 'Carbon: overflow content', url: 'https://carbondesignsystem.com/patterns/overflow-content/' },
    { name: 'Primer: data table', url: 'https://primer.style/product/components/data-table/guidelines/' },
    { name: 'Primer: truncate', url: 'https://primer.style/product/components/truncate/guidelines/' },
    { name: 'web.dev: overflow', url: 'https://web.dev/learn/css/overflow' },
    { name: 'W3C: reflow', url: 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html' },
  ],
})
