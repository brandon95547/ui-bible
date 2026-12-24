import * as React from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import { cn } from '@/lib/cn'
import { PageLink } from '@/app/PageLink'
import { hrefFor } from '@/lib/router'
import { useScrollSpy } from '@/lib/hooks'
import { Badge } from '@/ui/Display'
import { Breadcrumbs } from '@/ui/Navigation'
import { PAGE_BY_ID } from '@/docs/nav'
import { currentSectionId, scrollToSection, sectionHref } from './anchors'
import { ColorPalette } from './ColorPalette'
import { PreviewContext } from './preview-context'
import { PreviewStage, Specimen } from './PreviewStage'
import {
  A11yPanel,
  AnatomyView,
  CodeBlock,
  DecisionTableView,
  GuidanceGrid,
  NotesGrid,
  PropsTable,
  Section,
  SizeTable,
  SourceList,
  SubHeading,
  TokenTable,
} from './blocks'
import type { DocSpec } from './types'

interface DocPageProps {
  spec: DocSpec
  onNavigate: (id: string) => void
  isFavorite: boolean
  onToggleFavorite: () => void
  prev?: { id: string; title: string }
  next?: { id: string; title: string }
}

/**
 * Renders a DocSpec into the canonical page. The order is fixed and the
 * numbering is derived — a page cannot accidentally reorder itself.
 *
 * The live preview is section 1. Prose about a component is worth less than
 * the component itself, so nothing is allowed to sit above it.
 */
export function DocPage({
  spec,
  onNavigate,
  isFavorite,
  onToggleFavorite,
  prev,
  next,
}: DocPageProps) {
  const { meta } = spec
  // A board is a poster, not a column of prose: it takes the page's full width,
  // carries its own h1 in its masthead, and is its own table of contents.
  const board = spec.board
  const container = board ? 'max-w-[100rem]' : 'max-w-[64rem] xl:max-w-[76rem]'

  // The tree in nav.ts is the single source of truth for where a page lives,
  // so a page moving between groups needs one edit, not two that can disagree.
  const navEntry = PAGE_BY_ID.get(meta.id)
  const trail = navEntry
    ? navEntry.path.split(' · ')
    : meta.group
      ? [meta.group]
      : []
  const aliases = navEntry?.aliases ?? []

  const sections = React.useMemo(() => {
    const out: { id: string; title: string; depth?: 1 | 2 }[] = []
    if (spec.preview) {
      out.push({ id: 'preview', title: 'Live preview' })
      // A preview that is one long comparison can list its own parts. They sit
      // under Live preview rather than beside it: they are places inside a
      // section, not sections, and numbering them would say otherwise.
      spec.preview.contents?.forEach((c) => out.push({ ...c, depth: c.depth ?? 1 }))
    }
    spec.sheet?.forEach((b) => out.push({ id: b.id, title: b.title }))
    if (spec.anatomy) out.push({ id: 'anatomy', title: 'Anatomy' })
    if (spec.palette) out.push({ id: 'palette', title: 'Color palette' })
    if (spec.tokens?.length) out.push({ id: 'tokens', title: 'Design tokens' })
    if (spec.sizes?.length) out.push({ id: 'sizes', title: 'Recommended sizes' })
    spec.tables?.forEach((t) => out.push({ id: t.id, title: t.title }))
    if (spec.do?.length) out.push({ id: 'do', title: 'Do' })
    if (spec.dont?.length) out.push({ id: 'dont', title: "Don't" })
    if (spec.a11y) out.push({ id: 'accessibility', title: 'Accessibility' })
    if (spec.code) out.push({ id: 'code', title: 'Code' })
    if (spec.notes) out.push({ id: 'notes', title: 'Notes' })
    spec.appendix?.forEach((a) => out.push({ id: a.id, title: a.title }))
    if (spec.sources?.length) out.push({ id: 'sources', title: 'Sources' })
    return out
  }, [spec])

  // Document order, which is the order the spy reads as reading order.
  const ids = React.useMemo(() => sections.map((s) => s.id), [sections])
  const activeSection = useScrollSpy(ids)
  // Only the sections themselves are numbered, so a preview that lists its
  // parts does not push Anatomy from 02 to 09.
  const numbered = React.useMemo(() => sections.filter((s) => !s.depth).map((s) => s.id), [sections])
  const num = (id: string) => numbered.indexOf(id) + 1

  // Arriving on `#/colors#tokens` — pasted, bookmarked, or reloaded — has to
  // land on the section. The page's chunk resolves after the hash is read, so
  // by the time the browser would normally scroll there is nothing to find.
  React.useEffect(() => {
    const target = currentSectionId()
    if (!target) return
    const frame = requestAnimationFrame(() => scrollToSection(target, 'auto'))
    return () => cancelAnimationFrame(frame)
  }, [spec])

  return (
    <article className="relative">
      {/* ---- PAGE HEADER --------------------------------------------------
          Scrolls away with the page. It is an introduction — the title, what
          the thing is for, what else it gets called — and you read it once, at
          the top. Pinned, it spent a fifth of the viewport restating that on
          every screen of a page that is mostly examples, and the app bar above
          it already names where you are. Nothing here is a control you reach
          for mid-page; the section you want is in "On this page", which is
          pinned precisely because it IS reached for mid-page. */}
      <header className="-mx-6 border-b border-[var(--ds-border-subtle)] px-6 pb-4 pt-5 sm:-mx-10 sm:px-10">
        {/* Must track the body container below (including its xl step) or the
            breadcrumb and h1 sit inset from the prose they introduce. */}
        <div className={cn('mx-auto flex flex-col gap-2.5', container)}>
          <div className="flex items-center justify-between gap-4">
            <Breadcrumbs
              items={[
                { label: 'UI Bible', href: hrefFor('home'), onClick: () => onNavigate('home') },
                ...trail.map((label) => ({ label })),
                { label: meta.title },
              ]}
            />
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              className={cn(
                'grid h-7 w-7 shrink-0 place-items-center rounded-[var(--radius-md)] transition-colors',
                isFavorite
                  ? 'text-[var(--ds-warning)]'
                  : 'text-[var(--ds-fg-muted)] hover:bg-[var(--ds-layer-hover)] hover:text-[var(--ds-fg)]',
              )}
            >
              <Star size={15} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>
          {!board && (
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-h1 text-[var(--ds-fg)]">{meta.title}</h1>
              {meta.status && meta.status !== 'stable' && (
                <Badge tone={meta.status === 'deprecated' ? 'danger' : 'warning'} size="sm">
                  {meta.status}
                </Badge>
              )}
            </div>
          )}
          {!board && <p className="max-w-[68ch] text-body-lg text-[var(--ds-fg-muted)]">{meta.tagline}</p>}
          {aliases.length > 0 && (
            // Stated up front, so someone who arrived looking for "modal"
            // learns the name we use before reading a single guideline. Muted,
            // not disabled: --ds-fg-disabled is 2.66:1 and this system exempts
            // it from contrast rules precisely because nothing readable may
            // use it.
            <p className="max-w-[68ch] text-caption text-[var(--ds-fg-muted)]">
              Also called {aliases.join(', ')} — in this system{' '}
              {aliases.length > 1 ? 'all of them are' : 'that is'}{' '}
              <span className="text-[var(--ds-fg-secondary)]">{meta.title}</span>.
            </p>
          )}
        </div>
      </header>

      {/* ---- BODY + TOC --------------------------------------------------- */}
      <div className={cn('mx-auto flex gap-10 pb-24', board ? 'pt-6' : 'pt-10', container)}>
        <div className="flex min-w-0 flex-1 flex-col gap-14">
          {/* BOARD — a design sheet drawn as one poster. See DocSpec.board. */}
          {board?.({ onNavigate })}

          {/* 1 — LIVE PREVIEW */}
          {spec.preview && (
            <Section
              id="preview"
              index={num('preview')}
              title="Live preview"
              description="Everything below is the real component. Change the controls, tab through it, and turn on Inspector Mode to read any value off the screen."
            >
              {/* Each stage is told which block it is, so it can offer to
                  reopen exactly itself in a device window. This is the only
                  place that knows both halves of that address. */}
              <div className="flex flex-col gap-8">
                <PreviewContext.Provider value={{ pageId: meta.id, blockId: '' }}>
                  {spec.preview.render}
                </PreviewContext.Provider>

                {spec.preview.examples?.map((ex) => (
                  <div key={ex.id} id={ex.id} className="scroll-mt-28">
                    <SubHeading description={ex.description}>{ex.title}</SubHeading>
                    <PreviewContext.Provider value={{ pageId: meta.id, blockId: ex.id }}>
                      {ex.render}
                    </PreviewContext.Provider>
                  </div>
                ))}

                {spec.preview.states && spec.preview.states.length > 0 && (
                  <div>
                    <SubHeading description="Every state a user can put this component into, rendered side by side. If a state is missing here, it is missing in production too.">
                      Interaction states
                    </SubHeading>
                    <div className="grid gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                      {spec.preview.states.map((s) => (
                        <Specimen key={s.label} label={s.label} note={s.note}>
                          {s.render}
                        </Specimen>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Section>
          )}

          {/* SHEET — a page that is a body of values opens on those values,
              each group a section of its own. See DocSpec.sheet. */}
          {spec.sheet?.map((b) => (
            <Section key={b.id} id={b.id} index={num(b.id)} title={b.title} description={b.description}>
              {b.render}
            </Section>
          ))}

          {/* 2 — ANATOMY */}
          {spec.anatomy && (
            <Section
              id="anatomy"
              index={num('anatomy')}
              title="Anatomy"
              description="Every part, every measurement, and the reason it is that number."
            >
              <AnatomyView spec={spec.anatomy} />
            </Section>
          )}

          {/* 3 — COLOR PALETTE */}
          {spec.palette && (
            <Section
              id="palette"
              index={num('palette')}
              title="Color palette"
              description="Every color in the active theme, resolved from the running stylesheet. Click any swatch to copy its value."
            >
              <ColorPalette />
            </Section>
          )}

          {/* 4 — TOKENS */}
          {spec.tokens && spec.tokens.length > 0 && (
            <Section
              id="tokens"
              index={num('tokens')}
              title="Design tokens used"
              description="Values are read live from the running stylesheet, so this table can never drift from the code. Click any value to copy it."
            >
              <TokenTable tokens={spec.tokens} />
            </Section>
          )}

          {/* 5 — SIZES */}
          {spec.sizes && spec.sizes.length > 0 && (
            <Section
              id="sizes"
              index={num('sizes')}
              title="Recommended sizes"
              description="Pick a size from this table. Do not invent a new one — a fourth height is how a design system starts dying."
            >
              <SizeTable rows={spec.sizes} />
            </Section>
          )}

          {/* DECISION TABLES — each one a section, so it can be linked to */}
          {spec.tables?.map((t) => (
            <Section key={t.id} id={t.id} index={num(t.id)} title={t.title} description={t.description}>
              <DecisionTableView table={t} />
            </Section>
          ))}

          {/* 6 — DO */}
          {spec.do && spec.do.length > 0 && (
            <Section id="do" index={num('do')} title="Do">
              <GuidanceGrid items={spec.do} tone="do" />
            </Section>
          )}

          {/* 7 — DON'T */}
          {spec.dont && spec.dont.length > 0 && (
            <Section id="dont" index={num('dont')} title="Don't">
              <GuidanceGrid items={spec.dont} tone="dont" />
            </Section>
          )}

          {/* 8 — ACCESSIBILITY */}
          {spec.a11y && (
            <Section
              id="accessibility"
              index={num('accessibility')}
              title="Accessibility"
              description="Not a checklist to run at the end. These are the requirements the component was built from."
            >
              <A11yPanel spec={spec.a11y} />
            </Section>
          )}

          {/* 9 — CODE */}
          {spec.code && (
            <Section id="code" index={num('code')} title="Code">
              <div className="flex flex-col gap-6">
                {spec.code.usage && (
                  <div>
                    <SubHeading description={spec.code.usage.caption}>Example usage</SubHeading>
                    <CodeBlock
                      code={spec.code.usage.code}
                      lang={spec.code.usage.lang}
                      showLineNumbers
                    />
                  </div>
                )}
                {spec.code.html && (
                  <div>
                    <SubHeading description={spec.code.html.caption}>
                      Framework-free HTML
                    </SubHeading>
                    <CodeBlock code={spec.code.html.code} lang={spec.code.html.lang} />
                  </div>
                )}
                {spec.code.css && (
                  <div>
                    <SubHeading description={spec.code.css.caption}>CSS</SubHeading>
                    <CodeBlock code={spec.code.css.code} lang={spec.code.css.lang} />
                  </div>
                )}
                {spec.code.api && spec.code.api.length > 0 && (
                  <div className="flex flex-col gap-5">
                    <SubHeading>Component API</SubHeading>
                    {spec.code.api.map((a) => (
                      <PropsTable key={a.name} name={a.name} props={a.props} />
                    ))}
                  </div>
                )}
              </div>
            </Section>
          )}

          {/* 10 — NOTES */}
          {spec.notes && (
            <Section id="notes" index={num('notes')} title="Notes">
              <NotesGrid notes={spec.notes} />
            </Section>
          )}

          {/* APPENDIX */}
          {spec.appendix?.map((a) => (
            <Section
              key={a.id}
              id={a.id}
              index={num(a.id)}
              title={a.title}
              description={a.description}
            >
              {a.render}
            </Section>
          ))}

          {/* SOURCES */}
          {spec.sources && spec.sources.length > 0 && (
            <Section
              id="sources"
              index={num('sources')}
              title="Sources"
              description="What the rules on this page were checked against. The wording and the final call are ours."
            >
              <SourceList sources={spec.sources} />
            </Section>
          )}

          {/* ---- PREV / NEXT --------------------------------------------- */}
          {(prev || next) && (
            <nav
              aria-label="Pagination"
              className="mt-6 grid gap-3 border-t border-[var(--ds-border-subtle)] pt-6 sm:grid-cols-2"
            >
              {prev ? (
                <PageLink
                  to={prev.id}
                  onNavigate={onNavigate}
                  className="group flex flex-col gap-1 rounded-[var(--radius-lg)] border border-[var(--ds-border-subtle)] bg-[var(--ds-surface)] p-3.5 text-left transition-all hover:border-[var(--ds-border)] hover:bg-[var(--ds-layer-hover)]"
                >
                  <span className="flex items-center gap-1.5 text-caption text-[var(--ds-fg-muted)]">
                    <ArrowLeft size={12} /> Previous
                  </span>
                  <span className="text-label text-[var(--ds-fg)]">{prev.title}</span>
                </PageLink>
              ) : (
                <span />
              )}
              {next && (
                <PageLink
                  to={next.id}
                  onNavigate={onNavigate}
                  className="group flex flex-col items-end gap-1 rounded-[var(--radius-lg)] border border-[var(--ds-border-subtle)] bg-[var(--ds-surface)] p-3.5 text-right transition-all hover:border-[var(--ds-border)] hover:bg-[var(--ds-layer-hover)]"
                >
                  <span className="flex items-center gap-1.5 text-caption text-[var(--ds-fg-muted)]">
                    Next <ArrowRight size={12} />
                  </span>
                  <span className="text-label text-[var(--ds-fg)]">{next.title}</span>
                </PageLink>
              )}
            </nav>
          )}
        </div>

        {/* ---- ON THIS PAGE ------------------------------------------------ */}
        <aside className={cn('hidden w-52 shrink-0', !board && 'xl:block')}>
          {/* 10.5rem used to be the height of the pinned header this had to
              clear. With that gone it only has the app bar above it, so it
              rides near the top of the column instead of a third of the way
              down it. */}
          <nav aria-label="On this page" className="sticky top-8 flex flex-col gap-2">
            <h2 className="px-2 text-overline uppercase text-[var(--ds-fg-muted)]">On this page</h2>
            <ul className="flex flex-col gap-px border-l border-[var(--ds-border-subtle)]">
              {sections.map((s) => {
                const active = activeSection === s.id
                return (
                  <li key={s.id}>
                    <a
                      href={sectionHref(s.id)}
                      onClick={() => requestAnimationFrame(() => scrollToSection(s.id))}
                      className={cn(
                        'relative flex items-baseline gap-2 py-1.5 pr-2 text-caption transition-colors',
                        // A child starts where its parent's title starts — past
                        // the number column — so the indent reads as belonging
                        // rather than as a smaller margin.
                        !s.depth && 'pl-3',
                        s.depth === 1 && 'pl-8',
                        s.depth === 2 && 'pl-11',
                        active
                          ? 'text-[var(--ds-fg)]'
                          : 'text-[var(--ds-fg-muted)] hover:text-[var(--ds-fg-secondary)]',
                      )}
                    >
                      {active && (
                        <span
                          aria-hidden
                          className="absolute -left-px top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-[var(--ds-accent)]"
                        />
                      )}
                      {!s.depth && (
                        <span className="font-mono text-[13px] tabular-nums text-[var(--ds-fg-disabled)]">
                          {String(num(s.id)).padStart(2, '0')}
                        </span>
                      )}
                      {s.title}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        </aside>
      </div>
    </article>
  )
}

export { PreviewStage }
