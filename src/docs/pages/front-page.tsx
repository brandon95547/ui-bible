import * as React from 'react'
import { cn } from '@/lib/cn'
import { Button } from '@/ui/Button'
import { Knob, KnobSelect, PreviewStage, Stack, defineDoc } from '../framework/kit'

const WIDTHS = ['laptop', 'phone'] as const
type Width = (typeof WIDTHS)[number]

/* One worked example, drawn plainly: the order and the words are the lesson. */
function Example() {
  const [width, setWidth] = React.useState<Width>('laptop')
  const phone = width === 'phone'
  const muted = 'text-body-sm text-[var(--ds-fg-muted)]'
  return (
    <PreviewStage
      label="A front page, in order"
      center={false}
      minHeight={0}
      allowResize={false}
      controls={
        <Knob label="Screen">
          <KnobSelect value={width} onChange={setWidth} options={WIDTHS} />
        </Knob>
      }
    >
      <div
        className={cn(
          '@container mx-auto w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-canvas)]',
          phone && 'max-w-[22rem]',
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[var(--ds-border-subtle)] px-5 py-3">
          <span className="text-label text-[var(--ds-fg)]">Hartwell Roofing</span>
          <span className={muted}>{phone ? 'Menu' : 'Services · Prices · Our work · Contact'}</span>
        </div>
        <div className={cn('grid gap-6 px-5 py-8', !phone && 'items-center @2xl:grid-cols-[3fr_2fr]')}>
          <div className="flex flex-col gap-3">
            <p className={cn('text-[var(--ds-fg)]', phone ? 'text-h2' : 'text-h2 @2xl:text-h1')}>Roof repairs in Spokane, usually within 48 hours</p>
            <p className="text-body text-[var(--ds-fg-muted)]">A family crew fixing leaks and storm damage for homeowners since 1998.</p>
            <div className="mt-1 flex flex-wrap gap-2">
              <Button size="lg">Book a free inspection</Button>
              <Button size="lg" variant="secondary">See prices</Button>
            </div>
          </div>
          <div className="grid h-36 place-items-center rounded-[var(--radius-md)] bg-[var(--ds-surface)] px-3 text-center text-caption text-[var(--ds-fg-muted)]">
            A photo of the real crew on a real roof
          </div>
        </div>
        <div className="border-t border-dashed border-[var(--ds-accent-border)] px-5 py-1.5 text-caption text-[var(--ds-accent-text)]">
          First screen ends about here, with the next section already showing
        </div>
        {[
          ['What we do', 'Leak repair from $350 · Storm damage · Full replacement'],
          ['Recent work', 'Three named jobs, each with a photo and a link'],
          ['What customers say', 'Two reviews, linked to where they were posted'],
          ['Ready when you are', 'The same main button again, with the phone number'],
        ].map(([title, text]) => (
          <div key={title} className="border-t border-[var(--ds-border-subtle)] px-5 py-5">
            <p className="text-h4 text-[var(--ds-fg)]">{title}</p>
            <p className={cn('mt-1', muted)}>{text}</p>
          </div>
        ))}
        <div className={cn('border-t border-[var(--ds-border-subtle)] bg-[var(--ds-surface)] px-5 py-4', muted)}>
          Phone · Email · Address and hours · Privacy · Terms
        </div>
      </div>
    </PreviewStage>
  )
}

export default defineDoc({
  meta: {
    id: 'front-page',
    title: 'Front Page',
    tagline:
      'A visitor should know who you are, what you offer and whether it is for them before they scroll. Everything below that is proof.',
  },

  preview: { render: <Example /> },

  tables: [
    {
      id: 'sections',
      title: 'What goes on it, in order',
      description: 'Start from this and cut what the business does not need. Attention falls as people scroll, so order is priority.',
      columns: ['Section', 'What it has to do', 'Leave out'],
      rows: [
        ['Header', 'Logo at the top left, linked to the front page. Four or five plain links. Contact always among them.', 'Clever names. “Solutions” beside “What we do” makes people guess.'],
        ['Opening', 'What it is, who it is for, and one main button. A second, quieter route for people who are not ready.', '“Welcome”, a slogan alone, or a full-screen video.'],
        ['What you offer', 'Three to six offers in the customer’s words, each with a price or a range and a link to its own page.', 'Category names with nothing behind them.'],
        ['Proof', 'Real work, real people, real numbers, and reviews linked to where they were posted.', 'Unsigned praise and stock photos.'],
        ['How it works', 'Three or four steps, when buying is unfamiliar. Say how long it takes.', 'The section, if everyone already knows.'],
        ['Questions', 'The few things people ask before they buy: cost, time, area, guarantee.', 'Questions nobody has asked.'],
        ['Closing', 'The main button once more, with a phone number or email beside it.', 'A new offer nobody has seen yet.'],
        ['Footer', 'Contact details, hours, privacy, terms and the main links again.', 'A full site map, once there are more than about 25 pages.'],
      ],
    },
    {
      id: 'first-screen',
      title: 'The first-screen test',
      description: 'Show the page to someone for ten seconds, take it away, and ask. Check it on a phone and on a small laptop.',
      columns: ['Ask', 'It passes when'],
      rows: [
        ['What does this company do?', 'They say it in their own words, without quoting a slogan.'],
        ['Who is it for?', 'They name the customer, the place or the situation.'],
        ['What would you press?', 'They name the main button, and guess right about what happens next.'],
        ['Is there more below?', 'They say yes. Part of the next section is showing.'],
      ],
    },
    {
      id: 'trust',
      title: 'What makes it believable',
      description: 'People look for things they could check. A missing price or address is read as something hidden.',
      columns: ['Show', 'How'],
      rows: [
        ['Prices', 'The price, or a range with what moves it, plus every fee, before asking for any details.'],
        ['A way to reach a person', 'Phone and email in plain text, address, hours with the time zone, and how soon you reply. A form is extra.'],
        ['Real people and work', 'Names, faces and finished jobs. People study real photos and skip decoration.'],
        ['Outside opinion', 'Reviews that link to the site they were left on.'],
        ['Care', 'Current dates, no dead links, no spelling mistakes. One of each is enough to lose someone.'],
      ],
    },
  ],

  sizes: [
    { name: 'Heading', type: '40px, 28 to 32px on a phone', maxWidth: '20ch', use: 'One sentence that names the thing.' },
    { name: 'Opening', height: 'At most about 80% of the screen', use: 'So the next section shows, at a phone’s height and a laptop’s.' },
    { name: 'Main button', height: '48px', gap: '12px', use: 'In the first screen, then again at the end.' },
    { name: 'Between sections', gap: '64px phone, 96px desktop', use: 'Even gaps. One very large gap reads as the end of the page.' },
    { name: 'Contact form', use: 'Three to five fields.' },
    { name: 'Largest picture', use: 'Under 200 KB on a phone, with its space held so the page does not jump.' },
  ],

  do: [
    {
      title: 'Name the result on every button',
      why: 'People press “Get started” expecting information and land in a sign-up form. “Book a free inspection” cannot be misread.',
      render: (
        <Stack gap="sm">
          <Button>Book a free inspection</Button>
          <Button variant="secondary">See plans and prices</Button>
        </Stack>
      ),
    },
    {
      title: 'Offer one to four starting points',
      why: 'A front page mostly sends people onward. With ten equal blocks there is no place to begin.',
    },
    {
      title: 'Show the links on a phone when there are four or fewer',
      why: 'Hidden navigation is used less, and later. Past four, use a button labeled Menu, and repeat the key links in the page.',
    },
    {
      title: 'Show the thing itself',
      why: 'A screenshot, a finished kitchen or a plate of food says in a second what a paragraph cannot.',
    },
  ],

  dont: [
    {
      title: 'Do not let the opening look like the whole page',
      why: 'On one site with a full-screen video, 6 of 8 people in a test did not realize they could scroll.',
    },
    {
      title: 'Do not open a popup on arrival',
      why: 'It interrupts before the page has given anything, and gets closed unread. Legal consent is the exception. Never stack two.',
    },
    {
      title: 'Do not put anything important in a box that looks like an ad',
      why: 'Bright, boxed, moving panels get skipped. In one test 86% of people missed a figure set in large red type at the top of the page.',
    },
    {
      title: 'Do not invent proof',
      why: 'Made-up reviews, logos or numbers are found out, and they are against the law in many places. If there is none yet, show the work.',
    },
  ],

  a11y: {
    criteria: [
      { id: '1.4.5', name: 'Images of Text', level: 'AA' },
      { id: '2.4.2', name: 'Page Titled', level: 'A' },
      { id: '2.4.6', name: 'Headings and Labels', level: 'AA' },
    ],
    contrast: ['Measure text over a photo at its lightest spot. Add a solid or dark layer behind the words when it falls under 4.5:1.'],
    keyboard: [{ keys: 'Tab', does: 'Skip link, logo, navigation, then the main button.' }],
    aria: [{ attr: '<nav aria-label="Footer">', on: 'The footer links', note: 'Told apart from the main navigation.' }],
    focus: 'A sticky header must not cover the focused link. Set scroll-padding-top to its height.',
    screenReader: ['The headings alone should tell the story. Read only those, in order, as a check.'],
    touch: 'Phone numbers and email addresses are links, 44px tall.',
  },

  notes: {
    tips: [
      'Title the page with the company name, then what it does.',
      'Write the heading before choosing the photo.',
      'Put the most-asked question of a phone call in the first two screens.',
    ],
    mistakes: [
      'A logo in the center. People found their way back to the front page far less often than with it at the left.',
      'Text baked into a picture, which nobody can search, translate or enlarge.',
      'A sticky header that takes a third of a phone’s screen.',
    ],
    realWorld: [
      'More than half of all viewing time goes to the first screen, and about three quarters to the first two.',
      'The studies behind these figures are from 1997 to 2018. Read them as direction, not as today’s exact numbers.',
    ],
  },

  sources: [
    { name: 'Nielsen Norman: homepage design principles', url: 'https://www.nngroup.com/articles/homepage-design-principles/' },
    { name: 'Nielsen Norman: the illusion of completeness', url: 'https://www.nngroup.com/articles/illusion-of-completeness/' },
    { name: 'Nielsen Norman: scrolling and attention', url: 'https://www.nngroup.com/articles/scrolling-and-attention/' },
    { name: 'Nielsen Norman: trustworthy design', url: 'https://www.nngroup.com/articles/trustworthy-design/' },
    { name: 'Nielsen Norman: contact pages', url: 'https://www.nngroup.com/articles/contact-us-pages/' },
    { name: 'Nielsen Norman: footers', url: 'https://www.nngroup.com/articles/footers/' },
    { name: 'Nielsen Norman: “Get started” buttons', url: 'https://www.nngroup.com/articles/get-started/' },
    { name: 'Nielsen Norman: hamburger menus', url: 'https://www.nngroup.com/articles/hamburger-menus/' },
  ],
})
