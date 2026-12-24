import { Button } from '@/ui/Button'
import { Card } from '@/ui/Surface'
import { PreviewStage, defineDoc } from '../framework/kit'

export default defineDoc({
  meta: {
    id: 'onboarding',
    title: 'Onboarding & Permissions',
    tagline: 'People learn a product by using it. Get them to the first real result, and ask for things only when they need them.',
  },

  preview: {
    render: (
      <PreviewStage label="Asking at the right moment" center={false} minHeight={0} allowResize>
        <Card className="mx-auto w-full max-w-md">
          <p className="text-h3 text-[var(--ds-fg)]">Record your practice</p>
          <p className="mt-2 text-body text-[var(--ds-fg-muted)]">
            To hear which notes you play, we need your microphone. Your browser will ask next. Nothing is recorded until you press Start.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button>Continue</Button>
          </div>
        </Card>
      </PreviewStage>
    ),
  },

  tables: [
    {
      id: 'when-to-ask',
      title: 'When to ask for what',
      columns: ['You want', 'Ask', 'Say'],
      rows: [
        ['Camera, microphone or location', 'When they press the button that needs it', 'What it is for, in one sentence, before the browser asks'],
        ['Notifications', 'After something happens that they would want to hear about again', 'Exactly what they will get, and how often'],
        ['A rating or review', 'After a few finished tasks, never in the middle of one', 'Nothing more than the question. Wait at least a week or two before asking again'],
        ['Profile details', 'When a feature uses them', 'What it changes'],
        ['Payment', 'After the price and what it buys are on screen', 'The amount, how often, and how to cancel'],
      ],
    },
    {
      id: 'first-visit',
      title: 'The first visit',
      columns: ['Moment', 'Do this'],
      rows: [
        ['Welcome', 'One or two points at most, and one button.'],
        ['Setup', 'Start with good defaults. Ask only what the first task needs, and leave the rest for later.'],
        ['First task', 'Let them do the real thing, with a sample if they have nothing of their own yet.'],
        ['Tips', 'Beside the thing they describe, one at a time, gone after one use.'],
        ['Several steps', 'Say how many, or how long: Step 2 of 4, about 2 minutes.'],
        ['Afterward', 'Keep the tour and tips where people can find them again.'],
      ],
    },
  ],

  do: [
    { title: 'Make every step skippable', why: 'Someone who has used something similar wants to begin. Once skipped, it never returns on its own.' },
    { title: 'Keep working after a no', why: 'Leave the feature in place, explain what is missing, and say how to turn it on later.' },
  ],
  dont: [
    { title: 'Do not open with a five-slide tour', why: 'It explains things people have not seen yet, so nothing sticks. Most close it.' },
    { title: 'Do not ask for access when the page loads', why: 'Without a reason the answer is no, and browsers make a no hard to undo.' },
    { title: 'Do not label your own button Allow', why: 'It copies the system’s button and misleads. Use Continue, then let the browser ask.' },
  ],

  a11y: {
    criteria: [{ id: '3.3.8', name: 'Accessible Authentication', level: 'AA' }],
    contrast: ['A dimmed page behind a tip is still content. Keep the described control at full contrast.'],
    keyboard: [{ keys: 'Esc', does: 'Skips the tip or the tour.' }],
    aria: [{ attr: 'aria-current="step"', on: 'The current step', note: 'With the count in words.' }],
    focus: 'Moves to each tip and returns to the page when it closes.',
    screenReader: ['A tip beside a control needs that control’s name in its text.'],
    touch: 'Skip is a full-size target, not small gray text in a corner.',
  },

  sources: [
    { name: 'Apple: onboarding', url: 'https://developer.apple.com/design/human-interface-guidelines/onboarding' },
    { name: 'Apple: privacy', url: 'https://developer.apple.com/design/human-interface-guidelines/privacy' },
    { name: 'Apple: ratings and reviews', url: 'https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews' },
    { name: 'Fluent: onboarding', url: 'https://fluent2.microsoft.design/onboarding' },
  ],
})
