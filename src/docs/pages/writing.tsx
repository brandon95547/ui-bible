import { defineDoc } from '../framework/kit'

export default defineDoc({
  meta: {
    id: 'writing',
    title: 'Writing',
    tagline: 'Plain words, the point first, and one word for one thing everywhere. The words are part of the interface.',
  },

  tables: [
    {
      id: 'vocabulary',
      title: 'One word, one meaning',
      description: 'People notice when two buttons say different things, and wonder what the difference is.',
      columns: ['Word', 'Means', 'Not'],
      rows: [
        ['Delete', 'The thing is destroyed', 'Remove'],
        ['Remove', 'It leaves this list and still exists', 'Delete'],
        ['Clear', 'A field or selection is emptied', 'Reset'],
        ['Reset', 'It goes back to how it was last saved', 'Clear'],
        ['Cancel', 'Stop, and put things back as they were', 'Close'],
        ['Close', 'Leave. Nothing changes', 'Cancel, OK'],
        ['Done', 'It is already finished', 'Save'],
        ['Save', 'Keep these changes', 'Submit, OK'],
        ['New', 'Make something that did not exist', 'Add'],
        ['Add', 'Bring in something that exists', 'New'],
        ['Next and Back', 'Move through steps', 'Continue and Previous, in the same flow'],
        ['Sign in, sign up, sign out', 'Accounts', 'Log in, register, log off'],
      ],
    },
    {
      id: 'patterns',
      title: 'How each kind of text is written',
      columns: ['Text', 'Rule', 'Example'],
      rows: [
        ['Button', 'A verb and its object, one to three words. No period.', 'Send invoice'],
        ['Dialog title', 'The question, with the same verb as the button.', 'Delete 3 photos?'],
        ['Dialog text', 'What happens that they may not expect.', 'They will also leave your shared albums.'],
        ['Error title', 'What happened, in three or four words.', 'Card was declined'],
        ['Error text', 'What to do next, in one or two sentences.', 'Try another card, or call your bank.'],
        ['Success', 'What was done, in the past tense.', 'Invoice sent'],
        ['Waiting', 'What is happening, named. How far along, if known.', 'Uploading 6 photos'],
        ['Empty', 'What will be here, and how to start.', 'No invoices yet. Create your first one.'],
        ['Field label', 'What it is, one to three words.', 'Phone number'],
        ['Hint', 'What a good answer looks like, under the label.', 'Include the area code'],
        ['Switch', 'What happens when it is on.', 'Email me when someone replies'],
        ['Link', 'Where it goes, making sense on its own.', 'Read the refund policy'],
      ],
    },
    {
      id: 'dates-numbers',
      title: 'Dates, times and numbers',
      columns: ['For', 'Write', 'Because'],
      rows: [
        ['The last week', 'Just now, 5 minutes ago, 3 days ago', 'How long ago is the point.'],
        ['Older than a week', 'Mar 4, with the year if it is not this one', 'Counting back is work.'],
        ['A deadline', 'Friday, March 4 at 5:00 PM PST', 'People have to act on it.'],
        ['Any date', 'The month as a word', '03/04 is two different days in two countries.'],
        ['Four digits and up', '1,200', 'Easier to read at a glance.'],
        ['A column of numbers', 'The same number of decimals, with the unit in the heading', 'Otherwise the digits do not line up.'],
        ['A missing value', 'Blank, or Not set when that matters', 'A dash is read aloud as if it were data.'],
      ],
    },
  ],

  do: [
    { title: 'Put the point first', why: 'People read the first two or three words of a line and move on. Start headings and links with the word that matters.' },
    {
      title: 'Use sentence case everywhere',
      why: 'Capitals only at the start and on names. It is quicker to read, and nobody has to decide which words count. Native iPhone and Mac apps are the exception: their buttons and menus use title case.',
    },
    { title: 'Write for someone scanning', why: 'Short paragraphs, a heading for each idea, lists for anything with three parts. On an average page people read about a fifth of the words.' },
    { title: 'Say “you”, and use everyday words', why: 'Aim for what a 12 to 14 year old reads easily. Experts read faster at that level too.' },
  ],

  dont: [
    { title: 'Do not use Yes, No or OK for a decision', why: 'People read the button, not the question. The button has to stand alone.' },
    { title: 'Do not blame, joke or shout in an error', why: 'No “invalid”, no “oops”, no exclamation marks. Say plainly when the cause is unknown.' },
    { title: 'Do not point by place, color or shape', why: '“The green button on the right” fails on a phone, and for anyone who cannot see it. Use its name.' },
    { title: 'Do not say click', why: 'Many people tap. Select, choose or open works for everyone.' },
  ],

  a11y: {
    criteria: [
      { id: '1.3.3', name: 'Sensory Characteristics', level: 'A' },
      { id: '2.4.6', name: 'Headings and Labels', level: 'AA' },
      { id: '3.1.2', name: 'Language of Parts', level: 'AA' },
    ],
    contrast: ['Hints and placeholders are text. They need 4.5:1 like the rest.'],
    keyboard: [],
    aria: [{ attr: 'aria-label', on: 'Icon-only buttons', note: 'The same words the visible label would have used.' }],
    focus: 'Nothing here moves focus.',
    screenReader: ['Links and headings are read as lists, out of context. Each has to make sense alone.'],
    touch: 'A shorter label is not a smaller target. Padding makes the size.',
  },

  notes: {
    tips: [
      'Labels, headings, buttons and short hints take no period. Full sentences do.',
      'Drop “my” and “your” where the meaning survives: Orders, not My orders.',
      'An ellipsis on a button means more input comes first. Leave it off a plain confirmation.',
      'Use the same verb in the button, the dialog, and the message afterward.',
      'Let the browser format dates and numbers for the reader’s country. Never build them by hand.',
    ],
    mistakes: ['Three names for one thing: project, workspace and folder.', 'An error that repeats its own title.', 'A PDF for something people will read on a screen.'],
  },

  sources: [
    { name: 'Apple: writing', url: 'https://developer.apple.com/design/human-interface-guidelines/writing' },
    { name: 'Carbon: common actions', url: 'https://carbondesignsystem.com/patterns/common-actions/' },
    { name: 'Atlassian: error messages', url: 'https://atlassian.design/foundations/content/designing-messages/error-messages' },
    { name: 'Atlassian: dates and times', url: 'https://atlassian.design/foundations/content/date-time' },
    { name: 'Shopify: content', url: 'https://shopify.dev/docs/apps/design/content' },
    { name: 'Nielsen Norman: how little people read', url: 'https://www.nngroup.com/articles/how-little-do-users-read/' },
    { name: 'Nielsen Norman: writing links', url: 'https://www.nngroup.com/articles/writing-links/' },
  ],
})
