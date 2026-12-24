import * as React from 'react'
import { Button } from '@/ui/Button'
import { Checkbox } from '@/ui/Toggle'
import { PreviewStage, defineDoc } from '../framework/kit'

const CHECKLIST: { group: string; items: string[] }[] = [
  {
    group: 'Fits',
    items: [
      'Nothing is cut off, and the page never scrolls sideways, at every width in the table below',
      'Every button is in view and can be pressed, with the sidebar open',
      'The longest name, no items, one item and hundreds have all been tried',
      'It works with text at 200%',
    ],
  },
  {
    group: 'Looks right',
    items: [
      'Things of equal rank line up on the same edge',
      'Gaps come from the spacing scale, and groups sit further apart than what is inside them',
      'There is one main action, and it is the first thing seen when squinting',
      'It matches the other screens: same header, same buttons, same words',
    ],
  },
  {
    group: 'Works',
    items: [
      'Loading, empty, error and success have each been seen, not assumed',
      'People can cancel, go back and undo',
      'Costly mistakes are prevented, not only reported',
      'Typed text survives an error, a resize and the Back button',
    ],
  },
  {
    group: 'Reads well',
    items: [
      'The page says what it is for in the customer’s own words',
      'Every button names its result',
      'Every error says what happened and what to do',
      'Spelling is right, and no link is dead',
    ],
  },
  {
    group: 'Open to everyone',
    items: [
      'The whole task can be done with the keyboard, and focus is always visible',
      'Text contrast is measured at 4.5:1 or more',
      'Touch targets are 44px, with 8px between them',
      'The page has its own title, one h1, and a language set',
    ],
  },
  {
    group: 'Fast',
    items: [
      'The main content shows within 2.5 seconds on a phone',
      'Nothing jumps as it loads',
      'Pictures are sized for the screen that shows them',
    ],
  },
]
const TOTAL = CHECKLIST.reduce((n, g) => n + g.items.length, 0)

function Checklist() {
  const [done, setDone] = React.useState<ReadonlySet<string>>(new Set())
  const toggle = (item: string) =>
    setDone((prev) => {
      const next = new Set(prev)
      if (!next.delete(item)) next.add(item)
      return next
    })
  return (
    <PreviewStage label="The checklist" center={false} minHeight={0} allowResize={false}>
      <div className="flex w-full flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-label text-[var(--ds-fg)]">
            {done.size === TOTAL ? 'All checked. Ready to ship.' : `${done.size} of ${TOTAL} checked`}
          </p>
          <Button size="sm" variant="secondary" onClick={() => setDone(new Set())}>
            Start over
          </Button>
        </div>
        <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
          {CHECKLIST.map((g) => (
            <fieldset key={g.group} className="flex min-w-0 flex-col gap-3">
              <legend className="mb-3 text-h4 text-[var(--ds-fg)]">{g.group}</legend>
              {g.items.map((item) => (
                <Checkbox key={item} checked={done.has(item)} onChange={() => toggle(item)} label={item} />
              ))}
            </fieldset>
          ))}
        </div>
      </div>
    </PreviewStage>
  )
}

export default defineDoc({
  meta: {
    id: 'design-review',
    title: 'Design Review',
    tagline: 'A screen is finished when it has been looked at, not when the code is written. This is what to look at.',
  },

  preview: { render: <Checklist /> },

  tables: [
    {
      id: 'widths',
      title: 'The screens to look at',
      description: 'Real windows with real content. Faults hide between the sizes people usually test.',
      columns: ['Size', 'Stands for', 'Look for'],
      rows: [
        ['320 × 640', 'The smallest phone, or a laptop zoomed to 400%', 'Sideways scrolling, words cut in half'],
        ['390 × 844', 'Most phones', 'The main action within reach of the thumb'],
        ['844 × 390', 'A phone on its side', 'Pinned bars covering the content'],
        ['820 × 1180', 'A tablet', 'A phone layout stretched, or a laptop layout squeezed'],
        ['1024 × 768, sidebar open', 'A small laptop. The hardest one', 'Table buttons past the edge'],
        ['1280 × 800, sidebar open and closed', 'Most laptops', 'The same, and the main action in view'],
        ['1440 × 900', 'A large laptop', 'Balance'],
        ['1920 × 1080', 'A monitor', 'Lines of text too long, content adrift'],
      ],
    },
    {
      id: 'website',
      title: 'For a public website, also check',
      columns: ['Check', 'It passes when'],
      rows: [
        ['The first screen', 'A stranger can say what the company does after ten seconds.'],
        ['More below', 'Part of the next section shows, on a phone and on a laptop.'],
        ['Prices', 'A price or a range is there before any form.'],
        ['Contact', 'Phone and email are in the header or footer of every page.'],
        ['Pictures', 'They show the real people, place or work.'],
        ['Sharing', 'A link pasted in a message shows the right title and picture.'],
        ['Forms', 'A test message arrived.'],
      ],
    },
    {
      id: 'findings',
      title: 'How to write down what you find',
      columns: ['Write', 'Example'],
      rows: [
        ['Where', 'Admin, Users table, 1280px with the sidebar open'],
        ['What is wrong', 'The Message buttons are cut off at the right edge'],
        ['Which rule', 'Overflow: the actions column never scrolls away'],
        ['How bad', 'High: stops the task. Medium: slows it. Low: looks untidy.'],
        ['The fix', 'Pin the actions column, and move Joined into the detail'],
      ],
    },
  ],

  do: [
    { title: 'Review early, and again at the end', why: 'A rough layout is cheap to change. The same finding after launch costs a rebuild.' },
    { title: 'Look at one thing at a time', why: 'Go through once for fit, once for words, once by keyboard. One pass for everything misses most of it.' },
    { title: 'Turn a repeated finding into a test', why: 'A fault that came back twice will come back again. The code on Overflow & Truncation catches the most common one.' },
    { title: 'Write down what works, too', why: 'Otherwise the next redesign removes it.' },
  ],
  dont: [
    { title: 'Do not count “I don’t like it” as a finding', why: 'Name the rule it breaks or the person it stops. If there is neither, it is a preference.' },
    { title: 'Do not let a review replace watching people', why: 'A review finds broken rules. Only someone trying the task shows what they misunderstood. Five people find most of it.' },
  ],

  a11y: {
    contrast: ['Measure it. Eyes adapt, and a good monitor flatters.'],
    keyboard: [{ keys: 'Tab, Enter, Esc', does: 'Put the mouse away and finish the main task with these.' }],
    aria: [],
    focus: 'Watch where it goes after a dialog closes and after a row is deleted.',
    screenReader: ['Turn on VoiceOver and finish the main task once.'],
    touch: 'Use a real phone at least once. A small window has a mouse’s precision.',
  },

  sources: [
    { name: 'Nielsen Norman: ten usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
    { name: 'Nielsen Norman: how to run a review', url: 'https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/' },
    { name: 'W3C: WCAG 2.2', url: 'https://www.w3.org/TR/WCAG22/' },
    { name: 'Google: large-screen quality', url: 'https://developer.android.com/docs/quality-guidelines/large-screen-app-quality' },
    { name: 'web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
  ],
})
