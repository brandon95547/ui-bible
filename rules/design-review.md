# Design Review

A screen is finished when it has been looked at, not when the code is written. This is what to look at.

Also called: Ready to Ship, Launch Checklist.

## The screens to look at

Real windows with real content. Faults hide between the sizes people usually test.

| Size | Stands for | Look for |
| --- | --- | --- |
| 320 × 640 | The smallest phone, or a laptop zoomed to 400% | Sideways scrolling, words cut in half |
| 390 × 844 | Most phones | The main action within reach of the thumb |
| 844 × 390 | A phone on its side | Pinned bars covering the content |
| 820 × 1180 | A tablet | A phone layout stretched, or a laptop layout squeezed |
| 1024 × 768, sidebar open | A small laptop. The hardest one | Table buttons past the edge |
| 1280 × 800, sidebar open and closed | Most laptops | The same, and the main action in view |
| 1440 × 900 | A large laptop | Balance |
| 1920 × 1080 | A monitor | Lines of text too long, content adrift |

## For a public website, also check

| Check | It passes when |
| --- | --- |
| The first screen | A stranger can say what the company does after ten seconds. |
| More below | Part of the next section shows, on a phone and on a laptop. |
| Prices | A price or a range is there before any form. |
| Contact | Phone and email are in the header or footer of every page. |
| Pictures | They show the real people, place or work. |
| Sharing | A link pasted in a message shows the right title and picture. |
| Forms | A test message arrived. |

## How to write down what you find

| Write | Example |
| --- | --- |
| Where | Admin, Users table, 1280px with the sidebar open |
| What is wrong | The Message buttons are cut off at the right edge |
| Which rule | Overflow: the actions column never scrolls away |
| How bad | High: stops the task. Medium: slows it. Low: looks untidy. |
| The fix | Pin the actions column, and move Joined into the detail |

## Do

- **Review early, and again at the end.** A rough layout is cheap to change. The same finding after launch costs a rebuild.
- **Look at one thing at a time.** Go through once for fit, once for words, once by keyboard. One pass for everything misses most of it.
- **Turn a repeated finding into a test.** A fault that came back twice will come back again. The code on Overflow & Truncation catches the most common one.
- **Write down what works, too.** Otherwise the next redesign removes it.

## Don’t

- **Do not count “I don’t like it” as a finding.** Name the rule it breaks or the person it stops. If there is neither, it is a preference.
- **Do not let a review replace watching people.** A review finds broken rules. Only someone trying the task shows what they misunderstood. Five people find most of it.

## Accessibility

- Measure it. Eyes adapt, and a good monitor flatters.
- Key Tab, Enter, Esc: Put the mouse away and finish the main task with these.
- Focus: Watch where it goes after a dialog closes and after a row is deleted.
- Turn on VoiceOver and finish the main task once.
- Touch: Use a real phone at least once. A small window has a mouse’s precision.

## Sources

- [Nielsen Norman: ten usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Nielsen Norman: how to run a review](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/)
- [W3C: WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Google: large-screen quality](https://developer.android.com/docs/quality-guidelines/large-screen-app-quality)
- [web.dev: Web Vitals](https://web.dev/articles/vitals)
