# 1. One standard, checked against the professional sources

Date: 2026-12-23. Status: accepted by the owner, 2026-12-23.

## Context

An admin table lost its buttons past the right edge at laptop width, and nobody noticed. The UI Bible
had about 750 rules, but nothing on building a whole page, on overflow, on wording or on what to check
before shipping, and some of its pages contradicted each other. The owner wants one place to look, in
place of a dozen websites.

## What was read

Google Material (through Android's design docs, component docs and source; m3.material.io could not be
read directly) and web.dev · Apple's Human Interface Guidelines · Microsoft Fluent 2 and Windows ·
IBM Carbon · Atlassian · Shopify Polaris · GitHub Primer · WCAG 2.2, all 55 A and AA criteria ·
Nielsen Norman Group's free articles. The rules are written in our own words, and each page links the
sources behind its rules.

## The gap list, and where each went

| Gap | Page |
| --- | --- |
| How to build any page: order of work, layouts, panes, page header, where actions go | Building a Page (new) |
| What a front page says, trust, prices, contact, footer | Front Page (new) |
| Which overlay, message or navigation; what each becomes at each size; disabled, read-only or hidden | Choosing a Component (new) |
| Wrap, shorten or fold; who gives way in a table; what to test with | Overflow & Truncation (new) |
| First visit, and when to ask for access | Onboarding & Permissions (new) |
| Button words, errors, dates and numbers, writing to be scanned | Writing (new) |
| A checklist before shipping, and the screens to look at | Design Review (new) |
| Actions column, column widths, toolbar, empty cells, one status per row | Data Table |
| Tablet rail, short windows, `any-pointer`, `container-type` | Breakpoints, Sidebar |
| Save bar, review step, no repeated questions, no Reset, session warning | Form |
| Gaps between named pairs, alignment | Spacing, Visual Hierarchy |
| Loading by expected wait, holding space | Loading States |
| How hard to make a delete | Dialog |
| How a bottom sheet behaves | Drawer |
| Layout at large text sizes, contrast requests, scrolling boxes | Readable Type, Accessibility |

## Contradictions and errors settled

| Was | Now |
| --- | --- |
| "Large text" at 18.66px, or 14px bold | 24px, or 18.66px bold. WCAG counts in points |
| 44px called the WCAG AA minimum | 44px is our rule; AA is 24px |
| Placeholders exempt from contrast | They need 4.5:1 |
| Arrow keys as the alternative to dragging | A click or tap is needed |
| px sizes called a WCAG failure | Still wrong, because they ignore the reader's setting |
| Phone margin 24px on two pages, 16px on another | 24px for reading and websites, 16px for app screens |
| Form buttons right on one page, left on another | Left under a page form, right in a dialog or drawer |
| No Save button on settings | None for switches; Save for anything typed or picked |
| Drawer on a phone: fill the screen, or a sheet | Sheet for tasks, fill for navigation |
| Hide table columns, or never hide content | A column may go if its value stays in the row's detail |
| A dialog holds up to eight fields | Five. A drawer takes six to ten |
| Smallest text 12px | 13px, the owner's rule |

On a phone, about 20 pages scrolled sideways because of two shared frames. All pages now fit at 320px and up.

`DataTable` now sheds columns by its own width instead of the window's, and can pin a column to the
right (`sticky: 'end'`).

## Order of authority

The owner's decisions, then WCAG, then what most sources agree on, then our judgment.

## Kept on purpose

Cancel before the primary action, sentence case, no striped rows, an always-enabled submit button, the
200ms spinner delay, marking only optional fields.

## Left for the owner

- Page titles are weight 300. Apple advises against light weights and Windows uses semibold.
- Field borders work out at roughly 1.5 to 2.6:1 from the tokens, under our own 3:1 rule. Fixing it
  changes the look of every field in the theme.

## The rules as text

`npm run build` writes `rules/` from the same page specs, so the text an AI reads cannot drift from the
site. The global Claude file points to it and repeats none of it.
