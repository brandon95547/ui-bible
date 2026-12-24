import { defineDoc } from '../framework/kit'

export default defineDoc({
  meta: {
    id: 'choosing',
    title: 'Choosing a Component',
    tagline:
      'Most awkward screens start with the wrong container. Find what the person is doing on the left, and use what is on the right.',
  },

  tables: [
    {
      id: 'overlay',
      title: 'Which overlay',
      description: 'One at a time. An overlay that opens another overlay should have been a page.',
      columns: ['The person is', 'Use', 'On a phone'],
      rows: [
        ['Facing a decision they cannot skip', 'Dialog, two or three buttons', 'The same dialog'],
        ['Choosing what to do with one thing', 'Menu', 'Bottom sheet of actions: about four, with Cancel, and no scrolling'],
        ['Adjusting a few related controls', 'Popover', 'Bottom sheet'],
        ['Doing one short task, up to about 5 fields', 'Dialog', 'Full screen'],
        ['Editing 6 to 10 fields, or needing the page behind', 'Drawer', 'Bottom sheet, or full screen if it scrolls far'],
        ['Watching the page change as they work', 'A panel in the page, never a dialog', 'Bottom sheet at half height'],
        ['Doing something long, or with several steps', 'Its own page', 'Its own page'],
        ['Wondering what a control does', 'Tooltip, for an extra hint only', 'Text on the page. There is no hover.'],
      ],
    },
    {
      id: 'message',
      title: 'Which message',
      description: 'Match it to how much of the screen it concerns and how long it stays true.',
      columns: ['What happened', 'Use', 'It goes away'],
      rows: [
        ['One field is wrong', 'Text under that field', 'When the field is right'],
        ['A form or section failed', 'Banner at the top of that form or section', 'When it is fixed'],
        ['Something is true of the whole site', 'One banner above the page', 'When it stops being true, or when dismissed'],
        ['It worked, and the result is on screen', 'Nothing. The result is the message', '—'],
        ['It worked, but the result is out of sight', 'Toast', 'By itself, after about 5 seconds'],
        ['It can be undone only here', 'Toast with Undo', 'When dismissed, never by itself'],
        ['Nothing more can happen until they answer', 'Dialog', 'When they answer'],
        ['Something failed inside a dialog', 'Banner in that dialog, which stays open', 'When it is fixed'],
      ],
    },
    {
      id: 'navigation',
      title: 'Which navigation',
      description: 'Count the destinations, then how deep they go.',
      columns: ['You have', 'Use'],
      rows: [
        ['Two to five views of the same thing', 'Tabs'],
        ['Up to five destinations on a website', 'Links in the app bar'],
        ['Three to five destinations in a phone app', 'Bottom navigation, always labeled'],
        ['Six or more destinations in an app', 'Sidebar, grouped once it passes about seven'],
        ['Many pages in groups on a website', 'Mega menu, with a page behind each heading'],
        ['More than two levels', 'Breadcrumbs as well'],
        ['A set order', 'Steps, with Back and Next'],
        ['A destination with nothing in it yet', 'The same item, still enabled. Explain on the page.'],
      ],
    },
    {
      id: 'swap',
      title: 'What each becomes on a smaller screen',
      description: 'The component changes form. It is never just squeezed or stretched, and nothing is lost on the way.',
      columns: ['Laptop, 1024px and up', 'Tablet, 640 to 1023px', 'Phone'],
      rows: [
        ['Sidebar', 'Rail: icon with a label', 'Bottom navigation, or a menu'],
        ['Website links in a row', 'The same row', 'All of them if four or fewer, else a button labeled Menu'],
        ['Data table', 'Fewer columns, with the rest in the row’s detail', 'One card per row. If the point is comparing, a scrolling table with its first column pinned.'],
        ['List beside detail', 'With the rail, both. Otherwise two pages', 'Two pages'],
        ['Drawer', 'Drawer', 'Bottom sheet'],
        ['Dialog with a form', 'Dialog', 'Full screen'],
        ['Menu', 'Menu', 'Menu if short, bottom sheet if long'],
        ['Popover', 'Popover', 'Bottom sheet'],
        ['Filters in a row', 'Two or three, then More filters', 'One Filters button with a count, opening a sheet'],
        ['Tabs', 'Tabs', 'Tabs that scroll sideways, the last one partly showing'],
        ['Row of page actions', 'Main action, the rest in More', 'Main action, the rest in More'],
      ],
    },
    {
      id: 'unavailable',
      title: 'Disabled, read-only or hidden',
      columns: ['The reason', 'Show it as', 'And'],
      rows: [
        ['Not yet: something else comes first', 'Disabled', 'Say what is missing, beside it'],
        ['They may see it but not change it', 'Read-only', 'Full contrast, reachable by keyboard, copyable'],
        ['It does not apply here', 'Hidden', 'Nothing to explain'],
        ['They should not know it exists', 'Hidden', 'And refused by the server too'],
        ['A form that is not finished', 'Enabled', 'Pressing it shows what is missing'],
      ],
    },
  ],

  do: [
    {
      title: 'Start with the page, then add layers',
      why: 'If the thing can simply be on the page, put it there. An overlay hides context and has to be dismissed.',
    },
    {
      title: 'Let Back close the open layer first',
      why: 'Moving to a page adds a step to the history. A menu, dialog or filter does not. Back that leaves the app, or takes twelve presses, comes from mixing the two.',
    },
  ],
  dont: [
    {
      title: 'Do not choose by what the last screen used',
      why: 'The same product can need a dialog in one place and a drawer in the next. What stays the same is the reason.',
    },
    {
      title: 'Do not use a dialog to tell people it worked',
      why: 'It makes them press OK to carry on. A dialog that only informs trains people to dismiss dialogs unread.',
    },
  ],

  a11y: {
    contrast: ['Read-only text keeps 4.5:1. Only disabled controls are exempt.'],
    keyboard: [
      { keys: 'Esc', does: 'Closes the top layer only.' },
      { keys: 'Tab', does: 'Stays inside a dialog. Passes through a panel that is part of the page.' },
    ],
    aria: [{ attr: 'aria-modal="true"', on: 'Dialogs and sheets that block the page', note: 'Never on a panel people can work beside.' }],
    focus: 'Goes into the layer when it opens, and back to what opened it when it closes.',
    screenReader: ['A component that changes form at a breakpoint keeps its name and its state.'],
    touch: 'Anything that needs hover needs a second way in.',
  },

  sources: [
    { name: 'Apple: modality', url: 'https://developer.apple.com/design/human-interface-guidelines/modality' },
    { name: 'Apple: action sheets', url: 'https://developer.apple.com/design/human-interface-guidelines/action-sheets' },
    { name: 'Carbon: notifications', url: 'https://carbondesignsystem.com/patterns/notification-pattern/' },
    { name: 'Carbon: disabled states', url: 'https://carbondesignsystem.com/patterns/disabled-states/' },
    { name: 'Android: adaptive navigation', url: 'https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation' },
    { name: 'Windows: navigation basics', url: 'https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics' },
  ],
})
