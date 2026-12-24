import * as React from 'react'
import {
  AlertTriangle,
  Check,
  Copy,
  Ear,
  Gauge,
  Hand,
  Keyboard,
  Lightbulb,
  Link2,
  Palette,
  Ruler,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { useCopy, useResolvedTokens } from '@/lib/hooks'
import { Badge } from '@/ui/Display'
import { scrollToSection, sectionHref } from './anchors'
import { CodeBlock } from './CodeBlock'
import type {
  A11ySpec,
  AnatomySpec,
  ApiProp,
  DecisionTable,
  Guidance,
  NotesSpec,
  SizeRow,
  SourceLink,
  TokenCategory,
  TokenUse,
} from './types'

/* ===========================================================================
   SECTION
   ======================================================================== */

export function Section({
  id,
  index,
  title,
  description,
  children,
  className,
}: {
  id: string
  index?: number
  title: string
  description?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn('scroll-mt-28', className)}>
      <header className="mb-5 flex flex-col gap-2">
        <div className="group flex items-baseline gap-3">
          {index !== undefined && (
            <span
              aria-hidden
              className="select-none font-mono text-caption tabular-nums text-[var(--ds-fg-disabled)]"
            >
              {String(index).padStart(2, '0')}
            </span>
          )}
          <h2 className="text-h2 text-[var(--ds-fg)]">{title}</h2>
          <a
            href={sectionHref(id)}
            onClick={() => requestAnimationFrame(() => scrollToSection(id))}
            aria-label={`Link to ${title}`}
            className="opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
          >
            <Link2 size={14} className="text-[var(--ds-fg-muted)]" />
          </a>
        </div>
        {description && (
          <p className="max-w-[62ch] text-body text-[var(--ds-fg-muted)]">{description}</p>
        )}
      </header>
      {children}
    </section>
  )
}

export function SubHeading({
  children,
  description,
}: {
  children: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <div className="mb-3 mt-8 flex flex-col gap-1 first:mt-0">
      <h3 className="text-h4 text-[var(--ds-fg)]">{children}</h3>
      {description && (
        <p className="max-w-[62ch] text-body-sm text-[var(--ds-fg-muted)]">{description}</p>
      )}
    </div>
  )
}

/* ===========================================================================
   OVERVIEW BLOCKS
   ======================================================================== */

export function UseList({
  items,
  tone,
}: {
  items: { text: string; instead?: string; to?: string }[]
  tone: 'do' | 'dont'
}) {
  const good = tone === 'do'
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((it) => (
        <li key={it.text} className="flex gap-2.5">
          <span
            aria-hidden
            className={cn(
              'mt-[3px] grid h-[17px] w-[17px] shrink-0 place-items-center rounded-full',
              good
                ? 'bg-[var(--ds-success-subtle)] text-[var(--ds-success-text)]'
                : 'bg-[var(--ds-danger-subtle)] text-[var(--ds-danger-text)]',
            )}
          >
            {good ? <Check size={11} strokeWidth={3} /> : <X size={11} strokeWidth={3} />}
          </span>
          <span className="text-body-sm leading-relaxed text-[var(--ds-fg-secondary)]">
            {it.text}
            {it.instead && (
              <>
                {' '}
                <span className="text-[var(--ds-fg-muted)]">
                  Use{' '}
                  {it.to ? (
                    <a
                      href={it.to}
                      className="text-[var(--ds-accent-text)] underline-offset-2 hover:underline"
                    >
                      {it.instead}
                    </a>
                  ) : (
                    <span className="text-[var(--ds-fg-secondary)]">{it.instead}</span>
                  )}{' '}
                  instead.
                </span>
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}

/* ===========================================================================
   ANATOMY
   ======================================================================== */

const kindColor: Record<NonNullable<AnatomySpec['parts'][number]['kind']>, string> = {
  space: 'var(--p-brand-400)',
  size: 'var(--p-info-400)',
  color: 'var(--p-viz-5)',
  type: 'var(--p-success-400)',
  shape: 'var(--p-warning-400)',
  motion: 'var(--p-viz-6)',
}

export function AnatomyView({ spec }: { spec: AnatomySpec }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex min-w-0 flex-col gap-3">
        <div className="relative flex min-h-[13rem] items-center justify-center-safe overflow-x-auto rounded-[var(--radius-xl)] border border-[var(--ds-border-subtle)] bg-[var(--ds-surface-inset)] p-4 sm:p-8">
          {spec.render}
        </div>
        {spec.caption && (
          <p className="text-caption text-[var(--ds-fg-muted)]">{spec.caption}</p>
        )}
      </div>

      <ol className="flex flex-col gap-0">
        {spec.parts.map((p, i) => (
          <li
            key={p.n}
            className={cn(
              'flex gap-3 py-2.5',
              i !== spec.parts.length - 1 && 'border-b border-[var(--ds-border-subtle)]',
            )}
          >
            <span
              aria-hidden
              className="mt-0.5 grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full text-[13px] font-bold text-[var(--ds-canvas)]"
              style={{ background: kindColor[p.kind ?? 'space'] }}
            >
              {p.n}
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-label text-[var(--ds-fg)]">{p.label}</span>
                {p.value && (
                  <span className="font-mono text-[13px] text-[var(--ds-accent-text)]">
                    {p.value}
                  </span>
                )}
              </div>
              <p className="text-caption leading-relaxed text-[var(--ds-fg-muted)]">{p.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** A dimension arrow with a label. Used inside anatomy diagrams. */
export function Dim({
  size,
  label,
  axis = 'x',
  className,
}: {
  size: number | string
  label: string
  axis?: 'x' | 'y'
  className?: string
}) {
  const style = axis === 'x' ? { width: size } : { height: size }
  return (
    <span
      className={cn(
        'relative flex items-center justify-center',
        axis === 'x' ? 'h-4' : 'w-4 flex-col',
        className,
      )}
      style={style}
    >
      <span
        aria-hidden
        className={cn(
          'absolute bg-[var(--ds-accent)]',
          axis === 'x' ? 'inset-x-0 h-px' : 'inset-y-0 w-px',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'absolute bg-[var(--ds-accent)]',
          axis === 'x' ? 'left-0 h-2 w-px' : 'top-0 h-px w-2',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'absolute bg-[var(--ds-accent)]',
          axis === 'x' ? 'right-0 h-2 w-px' : 'bottom-0 h-px w-2',
        )}
      />
      <span
        className={cn(
          'relative z-10 rounded-[3px] bg-[var(--ds-surface-inset)] px-1 font-mono text-[13px] text-[var(--ds-accent-text)]',
          axis === 'y' && 'rotate-0',
        )}
      >
        {label}
      </span>
    </span>
  )
}

/* ===========================================================================
   TOKEN TABLE
   ======================================================================== */

const catMeta: Record<TokenCategory, { label: string; icon: React.ReactNode }> = {
  color: { label: 'Color', icon: <Palette size={13} /> },
  spacing: { label: 'Spacing', icon: <Ruler size={13} /> },
  radius: { label: 'Radius', icon: <Sparkles size={13} /> },
  shadow: { label: 'Shadow', icon: <Gauge size={13} /> },
  typography: { label: 'Typography', icon: <Target size={13} /> },
  motion: { label: 'Motion', icon: <Sparkles size={13} /> },
}

const CAT_ORDER: TokenCategory[] = ['color', 'spacing', 'radius', 'shadow', 'typography', 'motion']

/**
 * The resolved value of one token, click-to-copy. Color values get a swatch;
 * alpha tokens sit on a checkerboard so a 4.5% white wash is still visible
 * rather than reading as an empty chip.
 */
export function TokenValue({ value, isColor }: { value: string; isColor: boolean }) {
  const { copied, copy } = useCopy()

  if (value === '—') {
    return <span className="font-mono text-[13px] text-[var(--ds-fg-disabled)]">—</span>
  }

  return (
    <button
      type="button"
      onClick={() => copy(value)}
      title={`Copy ${value}`}
      aria-label={`Copy ${value} to clipboard`}
      className={cn(
        'group/copy flex items-center gap-2 rounded-[var(--radius-sm)] px-1 py-0.5 -mx-1 text-left',
        'transition-colors hover:bg-[var(--ds-layer-hover)]',
        'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ds-focus-ring)]',
      )}
    >
      {isColor && (
        // Backed by --ds-surface rather than left transparent: most of these
        // are alpha tokens, and a 4.5% white wash composited over the surface
        // it is designed to sit on is what the reader actually needs to see.
        <span className="h-4 w-4 shrink-0 rounded-[4px] bg-[var(--ds-surface)]">
          <span
            className="block h-full w-full rounded-[4px] ring-1 ring-inset ring-[var(--ds-border)]"
            style={{ background: value }}
          />
        </span>
      )}
      <span className="font-mono text-[13px] text-[var(--ds-fg-secondary)]">{value}</span>
      {copied ? (
        <Check size={11} className="shrink-0 text-[var(--ds-success-text)]" />
      ) : (
        <Copy
          size={11}
          className="shrink-0 text-[var(--ds-fg-disabled)] opacity-0 transition-opacity group-hover/copy:opacity-100"
        />
      )}
    </button>
  )
}

export function TokenTable({ tokens }: { tokens: TokenUse[] }) {
  // Resolved from the live document, so the table can never drift from the CSS
  // the way a hand-written value would — and re-read when the theme flips.
  const names = React.useMemo(
    () =>
      tokens
        .map((t) => (t.token.startsWith('--') ? t.token.split(/\s/)[0] : null))
        .filter((n): n is string => Boolean(n)),
    [tokens],
  )
  const resolved = useResolvedTokens(names)
  const live = React.useMemo(() => {
    const next: Record<string, string> = {}
    tokens.forEach((t) => {
      const name = t.token.startsWith('--') ? t.token.split(/\s/)[0] : null
      if (name && resolved[name]) next[t.token] = resolved[name]
    })
    return next
  }, [tokens, resolved])

  const grouped = CAT_ORDER.map((c) => [c, tokens.filter((t) => t.category === c)] as const).filter(
    ([, list]) => list.length > 0,
  )

  // Sub-headings within a category, in first-appearance order. Tokens with no
  // `group` collect under '' and render as a plain run of rows, so any page
  // that has not opted in looks exactly as it did before.
  const subGroups = (list: TokenUse[]) => {
    const order: string[] = []
    const byGroup = new Map<string, TokenUse[]>()
    list.forEach((t) => {
      const key = t.group ?? ''
      if (!byGroup.has(key)) {
        order.push(key)
        byGroup.set(key, [])
      }
      byGroup.get(key)!.push(t)
    })
    return order.map((k) => [k, byGroup.get(k)!] as const)
  }

  return (
    <div className="flex flex-col gap-5">
      {grouped.map(([cat, list]) => (
        <div key={cat}>
          <div className="mb-2 flex items-center gap-2 text-[var(--ds-fg-muted)]">
            {catMeta[cat].icon}
            <h3 className="text-overline uppercase">{catMeta[cat].label}</h3>
          </div>
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--ds-border-subtle)]">
            <table className="w-full table-fixed border-collapse text-body-sm [overflow-wrap:anywhere] sm:table-auto">
              <thead>
                <tr className="border-b border-[var(--ds-border-subtle)] bg-[var(--ds-surface-inset)]">
                  <th scope="col" className="px-3 sm:w-[16rem] py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
                    Token
                  </th>
                  <th scope="col" className="px-3 sm:w-[13rem] py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
                    Value
                  </th>
                  <th scope="col" className="px-2 py-2 sm:px-3 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
                    Used for
                  </th>
                </tr>
              </thead>
              <tbody>
                {subGroups(list).map(([groupName, rows]) => (
                  <React.Fragment key={groupName || '__ungrouped'}>
                    {groupName && (
                      <tr className="border-b border-[var(--ds-border-subtle)] bg-[var(--ds-layer-hover)]">
                        <th
                          scope="colgroup"
                          colSpan={3}
                          className="px-3 py-1.5 text-left text-overline uppercase text-[var(--ds-fg-secondary)]"
                        >
                          {groupName}
                        </th>
                      </tr>
                    )}
                    {rows.map((t) => {
                  const value = t.value ?? live[t.token] ?? '—'
                  const isColor =
                    cat === 'color' && /^(#|rgb|hsl|oklch|color-mix)/i.test(value.trim())
                  return (
                    <tr
                      key={t.token + t.usedFor}
                      className="border-b border-[var(--ds-border-subtle)] last:border-0"
                    >
                      <td className="px-2 py-2 sm:px-3 align-top">
                        <span className="font-mono text-[13px] text-[var(--ds-accent-text)]">
                          {t.token}
                        </span>
                      </td>
                      <td className="px-2 py-2 sm:px-3 align-top">
                        <TokenValue value={value} isColor={isColor} />
                      </td>
                      <td className="px-2 py-2 sm:px-3 align-top text-[var(--ds-fg-muted)]">{t.usedFor}</td>
                    </tr>
                  )
                    })}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ===========================================================================
   SIZE TABLE
   ======================================================================== */

const SIZE_COLS: { key: keyof SizeRow; label: string }[] = [
  { key: 'height', label: 'Height' },
  { key: 'padding', label: 'Padding' },
  { key: 'radius', label: 'Radius' },
  { key: 'icon', label: 'Icon' },
  { key: 'gap', label: 'Label gap' },
  { key: 'type', label: 'Type' },
  { key: 'minWidth', label: 'Min width' },
  { key: 'maxWidth', label: 'Max width' },
  { key: 'touch', label: 'Touch target' },
]

export function SizeTable({ rows }: { rows: SizeRow[] }) {
  const cols = SIZE_COLS.filter((c) => rows.some((r) => r[c.key]))
  return (
    <div
      // Scrolls inside its own box, so the keyboard has to be able to reach it.
      tabIndex={0}
      role="region"
      aria-label="Table, scrolls sideways"
      className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--ds-border-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ds-focus-ring)]"
    >
      <table className="w-full border-collapse text-body-sm">
        <thead>
          <tr className="border-b border-[var(--ds-border-subtle)] bg-[var(--ds-surface-inset)]">
            <th scope="col" className="whitespace-nowrap px-3 py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
              Size
            </th>
            {cols.map((c) => (
              <th
                key={c.key}
                scope="col"
                className="whitespace-nowrap px-3 py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]"
              >
                {c.label}
              </th>
            ))}
            <th scope="col" className="px-3 py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
              When to use
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b border-[var(--ds-border-subtle)] last:border-0">
              <th scope="row" className="whitespace-nowrap px-3 py-2 text-left text-label text-[var(--ds-fg)]">
                {r.name}
              </th>
              {cols.map((c) => (
                <td
                  key={c.key}
                  className="whitespace-nowrap px-3 py-2 font-mono text-[13px] tabular-nums text-[var(--ds-fg-secondary)]"
                >
                  {r[c.key] ?? '—'}
                </td>
              ))}
              <td className="px-3 py-2 text-[var(--ds-fg-muted)]">{r.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ===========================================================================
   DO / DON'T
   ======================================================================== */

export function GuidanceGrid({ items, tone }: { items: Guidance[]; tone: 'do' | 'dont' }) {
  const good = tone === 'do'
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((g) => (
        <figure
          key={g.title}
          className={cn(
            'flex flex-col overflow-hidden rounded-[var(--radius-xl)] border',
            good ? 'border-[var(--ds-success-border)]' : 'border-[var(--ds-danger-border)]',
          )}
        >
          {g.render && (
            <div
              className={cn(
                'flex min-h-[8.5rem] flex-1 flex-wrap items-center justify-center gap-3 p-6',
                good ? 'bg-[var(--ds-success-subtle)]' : 'bg-[var(--ds-danger-subtle)]',
              )}
            >
              {g.render}
            </div>
          )}
          <figcaption
            className={cn(
              'flex gap-2.5 border-t bg-[var(--ds-surface)] p-3.5',
              good ? 'border-[var(--ds-success-border)]' : 'border-[var(--ds-danger-border)]',
            )}
          >
            <span
              aria-hidden
              className={cn(
                'mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full',
                good
                  ? 'bg-[var(--ds-success)] text-[var(--ds-success-fg)]'
                  : 'bg-[var(--ds-danger)] text-[var(--ds-danger-fg)]',
              )}
            >
              {good ? <Check size={11} strokeWidth={3.2} /> : <X size={11} strokeWidth={3.2} />}
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <span className="text-label text-[var(--ds-fg)]">{g.title}</span>
              <span className="text-caption leading-relaxed text-[var(--ds-fg-muted)]">
                {g.why}
              </span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/* ===========================================================================
   ACCESSIBILITY PANEL
   ======================================================================== */

export function A11yPanel({ spec }: { spec: A11ySpec }) {
  return (
    <div className="flex flex-col gap-5">
      {spec.criteria && spec.criteria.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {spec.criteria.map((c) => (
            <span
              key={c.id}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface-inset)] py-1 pl-2.5 pr-1.5 text-caption text-[var(--ds-fg-secondary)]"
            >
              <span className="font-mono text-[13px] text-[var(--ds-fg-muted)]">{c.id}</span>
              {c.name}
              <Badge tone={c.level === 'AAA' ? 'accent' : 'success'} size="sm">
                {c.level}
              </Badge>
            </span>
          ))}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <A11yCard icon={<ShieldCheck size={14} />} title="Contrast">
          <ul className="flex flex-col gap-1.5">
            {spec.contrast.map((c) => (
              <Bullet key={c}>{c}</Bullet>
            ))}
          </ul>
        </A11yCard>

        <A11yCard icon={<Keyboard size={14} />} title="Keyboard">
          <table className="w-full border-collapse">
            <tbody>
              {spec.keyboard.map((k, i) => (
                <tr key={`${k.keys}-${i}`} className="align-top">
                  <td className="py-1 pr-3 whitespace-nowrap">
                    <kbd className="inline-block rounded-[5px] border border-b-2 border-[var(--ds-border)] bg-[var(--ds-surface-raised)] px-1.5 py-px font-sans text-[13px] font-medium text-[var(--ds-fg-secondary)]">
                      {k.keys}
                    </kbd>
                  </td>
                  <td className="py-1 text-caption leading-relaxed text-[var(--ds-fg-muted)]">
                    {k.does}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </A11yCard>

        <A11yCard icon={<Ear size={14} />} title="Screen readers">
          <ul className="flex flex-col gap-1.5">
            {spec.screenReader.map((s) => (
              <Bullet key={s}>{s}</Bullet>
            ))}
          </ul>
        </A11yCard>

        <A11yCard icon={<Target size={14} />} title="Focus & touch">
          <ul className="flex flex-col gap-1.5">
            <Bullet>{spec.focus}</Bullet>
            <Bullet>{spec.touch}</Bullet>
          </ul>
        </A11yCard>
      </div>

      {spec.aria.length > 0 && (
        <DecisionTableView
          table={{
            id: 'aria',
            title: 'ARIA attributes',
            columns: ['Attribute', 'Applied to', 'Notes'],
            rows: spec.aria.map((a) => [a.attr, a.on, a.note]),
          }}
        />
      )}
    </div>
  )
}

function A11yCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--ds-border-subtle)] bg-[var(--ds-surface)] p-4">
      <div className="mb-2.5 flex items-center gap-2 text-[var(--ds-fg-secondary)]">
        {icon}
        <h3 className="text-label">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2 text-caption leading-relaxed text-[var(--ds-fg-muted)]">
      <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--ds-fg-disabled)]" />
      <span>{children}</span>
    </li>
  )
}

/* ===========================================================================
   API TABLE
   ======================================================================== */

export function PropsTable({ name, props }: { name: string; props: ApiProp[] }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-mono text-label text-[var(--ds-fg)]">{name}</h3>
      <div
      // Scrolls inside its own box, so the keyboard has to be able to reach it.
      tabIndex={0}
      role="region"
      aria-label="Table, scrolls sideways"
      className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--ds-border-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ds-focus-ring)]"
    >
        <table className="w-full border-collapse text-body-sm">
          <thead>
            <tr className="border-b border-[var(--ds-border-subtle)] bg-[var(--ds-surface-inset)]">
              <th scope="col" className="px-3 py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
                Prop
              </th>
              <th scope="col" className="px-3 py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
                Type
              </th>
              <th scope="col" className="px-3 py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
                Default
              </th>
              <th scope="col" className="px-3 py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            {props.map((p) => (
              <tr key={p.name} className="border-b border-[var(--ds-border-subtle)] last:border-0">
                <td className="whitespace-nowrap px-3 py-2 align-top">
                  <span className="font-mono text-[13px] text-[var(--ds-fg)]">{p.name}</span>
                  {p.required && (
                    <span className="ml-1 text-[var(--ds-danger-text)]" title="Required">
                      *
                    </span>
                  )}
                </td>
                <td className="px-3 py-2 align-top">
                  <span className="font-mono text-[13px] leading-relaxed text-[var(--ds-accent-text)]">
                    {p.type}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-2 align-top font-mono text-[13px] text-[var(--ds-fg-muted)]">
                  {p.default ?? '—'}
                </td>
                <td className="px-3 py-2 align-top text-[var(--ds-fg-muted)]">{p.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ===========================================================================
   NOTES
   ======================================================================== */

const noteMeta = {
  tips: { title: 'Professional tips', icon: <Lightbulb size={14} />, tone: 'accent' },
  performance: { title: 'Performance', icon: <Gauge size={14} />, tone: 'info' },
  mistakes: { title: 'Common mistakes', icon: <AlertTriangle size={14} />, tone: 'warning' },
  realWorld: { title: 'Real-world recommendations', icon: <Hand size={14} />, tone: 'success' },
} as const

export function NotesGrid({ notes }: { notes: NotesSpec }) {
  const keys = (Object.keys(noteMeta) as (keyof typeof noteMeta)[]).filter(
    (k) => (notes[k]?.length ?? 0) > 0,
  )
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {keys.map((k) => {
        const meta = noteMeta[k]
        return (
          <div
            key={k}
            className="rounded-[var(--radius-xl)] border border-[var(--ds-border-subtle)] bg-[var(--ds-surface)] p-4"
          >
            <div
              className={cn(
                'mb-3 inline-flex items-center gap-2 rounded-full px-2.5 py-1',
                meta.tone === 'accent' && 'bg-[var(--ds-accent-subtle)] text-[var(--ds-accent-text)]',
                meta.tone === 'info' && 'bg-[var(--ds-info-subtle)] text-[var(--ds-info-text)]',
                meta.tone === 'warning' &&
                  'bg-[var(--ds-warning-subtle)] text-[var(--ds-warning-text)]',
                meta.tone === 'success' &&
                  'bg-[var(--ds-success-subtle)] text-[var(--ds-success-text)]',
              )}
            >
              {meta.icon}
              <h3 className="text-label-sm uppercase tracking-wide">{meta.title}</h3>
            </div>
            <ul className="flex flex-col gap-2">
              {notes[k]!.map((n) => (
                <li
                  key={n}
                  className="flex gap-2 text-body-sm leading-relaxed text-[var(--ds-fg-secondary)]"
                >
                  <span
                    aria-hidden
                    className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--ds-fg-disabled)]"
                  />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

/* ===========================================================================
   MISC SHARED
   ======================================================================== */

export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'max-w-[68ch] text-body leading-relaxed text-[var(--ds-fg-secondary)]',
        '[&_p+p]:mt-3.5 [&_strong]:font-semibold [&_strong]:text-[var(--ds-fg)]',
        '[&_a]:text-[var(--ds-accent-text)] [&_a]:underline-offset-2 hover:[&_a]:underline',
        '[&_ul]:mt-3 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_li]:pl-4 [&_li]:relative',
        "[&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.7em] [&_li]:before:h-1 [&_li]:before:w-1 [&_li]:before:rounded-full [&_li]:before:bg-[var(--ds-fg-disabled)] [&_li]:before:content-['']",
        className,
      )}
    >
      {children}
    </div>
  )
}

export { CodeBlock }

/* ===========================================================================
   DECISION TABLE
   Side by side where there is room, one block per row where there is not. It
   answers to its own width, so it never scrolls sideways.
   ======================================================================== */

export function DecisionTableView({ table }: { table: DecisionTable }) {
  return (
    <div className="@container w-full">
      <table role="table" className="block w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--ds-border-subtle)] text-body-sm [overflow-wrap:anywhere] @2xl:table @2xl:border-separate @2xl:border-spacing-0">
        <caption className="sr-only-ds">{table.title}</caption>
        <thead role="rowgroup" className="sr-only-ds @2xl:not-sr-only @2xl:table-header-group">
          <tr role="row">
            {table.columns.map((c) => (
              <th
                key={c}
                scope="col"
                role="columnheader"
                className="border-b border-[var(--ds-border-subtle)] bg-[var(--ds-surface-inset)] px-3 py-2 text-left text-label-sm font-medium text-[var(--ds-fg-muted)]"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block @2xl:table-row-group">
          {table.rows.map((row, r) => (
            <tr
              key={`${row[0]}-${r}`}
              role="row"
              className="block border-b border-[var(--ds-border-subtle)] px-3 py-3 last:border-0 @2xl:table-row @2xl:p-0 @2xl:[&:not(:last-child)>*]:border-b @2xl:[&>*]:border-[var(--ds-border-subtle)]"
            >
              <th
                scope="row"
                role="rowheader"
                className="block text-left align-top text-label-sm font-medium text-[var(--ds-fg)] @2xl:w-1/4 @2xl:table-cell @2xl:px-3 @2xl:py-2.5"
              >
                {row[0]}
              </th>
              {row.slice(1).map((cell, i) => (
                <td
                  key={table.columns[i + 1]}
                  role="cell"
                  className="mt-1.5 block align-top leading-relaxed text-[var(--ds-fg-secondary)] @2xl:mt-0 @2xl:table-cell @2xl:px-3 @2xl:py-2.5"
                >
                  <span aria-hidden className="block text-caption text-[var(--ds-fg-muted)] @2xl:hidden">
                    {table.columns[i + 1]}
                  </span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function SourceList({ sources }: { sources: SourceLink[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {sources.map((s) => (
        <li key={s.url}>
          <a
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="text-body-sm text-[var(--ds-accent-text)] underline underline-offset-4"
          >
            {s.name}
            <span className="sr-only-ds"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
