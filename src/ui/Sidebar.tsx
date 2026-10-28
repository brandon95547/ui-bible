import * as React from 'react'
import { ChevronsUpDown, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { cn } from '@/lib/cn'
import { NavItem } from '@/ui/Navigation'
import { Avatar } from '@/ui/Display'
import { MenuList, Popover, type MenuItemSpec } from '@/ui/Overlay'

/* ===========================================================================
   SIDEBAR — the product's navigation column, collapsible to a rail.

   Open, it is icons and labels; collapsed, a rail of icons. A collapsed rail
   opens while it is pointed at (or entered from the keyboard) and folds again
   when the pointer leaves — and it opens OVER the content, not beside it: its
   width grows while its inline-end margin gives the same amount back, both on
   one curve, so its room in the row never changes and nothing beside it moves.
   The toggle collapses it; pressed while a hover has it open, it keeps it open.
   The account menu holds it open for as long as the menu is up.

   It sits in a flex row beside the content (that is what the margin works
   against), and owns no breakpoint: below the width a column fits, the shell
   swaps it for a Drawer, as the Sidebar page explains.
   ======================================================================== */

export interface SidebarItem {
  id: string
  label: string
  icon: React.ReactNode
  /** A link. Leave it out only where the row is not a destination (a demo). */
  href?: string
  count?: number
}

export interface SidebarGroup {
  title?: string
  items: SidebarItem[]
}

export interface SidebarProps {
  groups: SidebarGroup[]
  /** The id of the current destination (aria-current="page"). */
  current?: string
  onNavigate?: (item: SidebarItem) => void
  /** Controlled. Leave it out and the sidebar keeps its own, from defaultCollapsed. */
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  /** A collapsed rail opens over the content while it is pointed at. */
  openOnHover?: boolean
  brand?: { mark: React.ReactNode; name: React.ReactNode; href?: string }
  /** The column's one call to action, above the account row. */
  action?: { label: string; icon: React.ReactNode; onClick?: () => void }
  account?: { name: string; detail?: string; src?: string; menu?: (MenuItemSpec | 'separator')[] }
  width?: number
  railWidth?: number
  /** The navigation landmark's name. */
  label?: string
  className?: string
}

// The pointer may slip off the edge and back without the rail folding under it.
const LEAVE_GRACE_MS = 120

export function Sidebar({
  groups,
  current,
  onNavigate,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  openOnHover = true,
  brand,
  action,
  account,
  width = 268,
  railWidth = 72,
  label = 'Main',
  className,
}: SidebarProps) {
  const [own, setOwn] = React.useState(defaultCollapsed)
  const collapsed = collapsedProp ?? own
  const setCollapsed = (next: boolean) => {
    if (collapsedProp === undefined) setOwn(next)
    onCollapsedChange?.(next)
  }

  // Open over the content from a hover or the keyboard, while collapsed.
  const [peek, setPeek] = React.useState(false)
  const folded = collapsed && !peek
  const root = React.useRef<HTMLElement>(null)
  const held = React.useRef(false)
  const leaving = React.useRef<number | undefined>(undefined)
  React.useEffect(() => { if (!collapsed) setPeek(false) }, [collapsed])
  React.useEffect(() => () => window.clearTimeout(leaving.current), [])

  const open = () => {
    window.clearTimeout(leaving.current)
    if (collapsed && openOnHover) setPeek(true)
  }
  // Not while the pointer is on it, a menu from it is up, or the keyboard is in it —
  // except as the menu closes, when it hands its trigger the focus back and that
  // focus should keep nothing open.
  const fold = React.useCallback((focus = true) => {
    const el = root.current
    if (!el || el.matches(':hover') || held.current || (focus && el.querySelector(':focus-visible'))) return
    setPeek(false)
  }, [])
  const hold = React.useCallback((on: boolean) => {
    held.current = on
    if (!on) window.setTimeout(() => fold(false))
  }, [fold])

  const toggle = () => {
    // Open from a hover: the toggle keeps it open.
    if (peek) {
      setPeek(false)
      setCollapsed(false)
      return
    }
    setCollapsed(!collapsed)
  }
  const toggleLabel = folded ? 'Expand sidebar' : peek ? 'Keep sidebar open' : 'Collapse sidebar'

  return (
    <aside
      ref={root}
      data-collapsed={collapsed || undefined}
      data-peek={peek || undefined}
      onPointerEnter={(e) => { if (e.pointerType !== 'touch') open() }}
      onPointerLeave={() => {
        window.clearTimeout(leaving.current)
        leaving.current = window.setTimeout(() => fold(), LEAVE_GRACE_MS)
      }}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) open() }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) window.setTimeout(() => fold()) }}
      style={{ width: folded ? railWidth : width, marginInlineEnd: peek ? railWidth - width : 0 }}
      className={cn(
        'group/sidebar relative flex h-full shrink-0 flex-col border-e border-[var(--ds-border-subtle)] bg-[var(--ds-surface)]',
        // Width and margin on one curve, so the footprint holds still while it opens.
        'transition-[width,margin-inline-end,box-shadow] duration-[var(--duration-normal)] ease-[var(--ease-standard)] motion-reduce:transition-none',
        peek ? 'z-30 shadow-e4' : 'z-10',
        className,
      )}
    >
      {/* Brand, and the toggle. Folded, the mark alone; where the rail does not open on
          hover, the toggle takes the mark's place while the rail is pointed at. */}
      <div className="relative flex h-14 shrink-0 items-center gap-2.5 border-b border-[var(--ds-border-subtle)] px-3">
        {brand && (
          <BrandLink
            href={brand.href}
            className={cn(
              'flex min-w-0 flex-1 items-center gap-2.5 rounded-[var(--radius-md)] transition-[opacity,padding] duration-[var(--duration-normal)]',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]',
              folded && !openOnHover && 'group-hover/sidebar:opacity-0',
            )}
            style={{ paddingInlineStart: folded ? `calc(50% - 16px)` : 0 }}
          >
            <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center">{brand.mark}</span>
            <span className={cn('truncate whitespace-nowrap text-ui font-medium text-[var(--ds-fg)] transition-opacity', folded && 'opacity-0')}>
              {brand.name}
            </span>
          </BrandLink>
        )}
        <button
          type="button"
          onClick={toggle}
          aria-label={toggleLabel}
          title={toggleLabel}
          aria-expanded={!folded}
          className={cn(
            'grid h-8 w-8 shrink-0 place-items-center rounded-[var(--radius-md)] border border-[var(--ds-border-subtle)]',
            'text-[var(--ds-fg-muted)] transition-[background-color,color,opacity] duration-[120ms]',
            'hover:bg-[var(--ds-layer-hover)] hover:text-[var(--ds-fg)]',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]',
            folded && 'absolute inset-x-0 mx-auto opacity-0 focus-visible:opacity-100',
            folded && !openOnHover && 'group-hover/sidebar:opacity-100',
            folded && openOnHover && 'pointer-events-none',
          )}
        >
          {folded || peek ? <PanelLeftOpen size={16} aria-hidden /> : <PanelLeftClose size={16} aria-hidden />}
        </button>
      </div>

      {/* Only the destinations scroll; nothing wraps or scrolls sideways as the width moves. */}
      <nav aria-label={label} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-2">
        {groups.map((g, gi) => (
          <div key={g.title ?? gi} className="mb-2">
            {/* A heading keeps its height in the rail, its words faded: a rail opening
                must not push the icons down under the pointer. */}
            {g.title && (
              <p
                className={cn(
                  'flex h-7 items-center whitespace-nowrap px-2.5 text-overline uppercase text-[var(--ds-fg-muted)] transition-opacity duration-[120ms]',
                  folded && 'opacity-0',
                )}
              >
                {g.title}
              </p>
            )}
            <ul className="flex flex-col gap-px">
              {g.items.map((item) => (
                <li key={item.id}>
                  <NavItem
                    href={item.href}
                    icon={item.icon}
                    label={item.label}
                    count={item.count}
                    active={item.id === current}
                    collapsed={folded}
                    onClick={onNavigate ? () => onNavigate(item) : undefined}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Outside the scroll, so it never scrolls away. */}
      {(action || account) && (
        <div className="flex shrink-0 flex-col gap-2 border-t border-[var(--ds-border-subtle)] p-2">
          {action && (
            <button
              type="button"
              onClick={action.onClick}
              aria-label={folded ? action.label : undefined}
              title={folded ? action.label : undefined}
              style={{ paddingInlineStart: folded ? 'calc(50% - 8px)' : 12 }}
              className={cn(
                'flex h-9 w-full items-center gap-2 rounded-full bg-[var(--ds-accent)] text-ui font-medium text-[var(--ds-accent-fg)]',
                'transition-[padding,background-color] duration-[var(--duration-normal)] hover:brightness-110',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]',
              )}
            >
              <span aria-hidden className="shrink-0">{action.icon}</span>
              <span className={cn('truncate whitespace-nowrap transition-opacity', folded && 'opacity-0')}>{action.label}</span>
            </button>
          )}
          {/* The menu's wrapper as wide as the column, so the row is. */}
          {account && (
            <div className="[&>span]:flex [&>span]:w-full">
              <Popover
                side="top"
                width="14rem"
                trigger={({ open: menuOpen, toggle: toggleMenu, ref }) => (
                  <>
                    <HoldWhile open={menuOpen} hold={hold} />
                    <button
                      ref={ref}
                      type="button"
                      onClick={toggleMenu}
                      aria-haspopup="menu"
                      aria-expanded={menuOpen}
                      aria-label={folded ? account.name : undefined}
                      style={{ paddingInlineStart: folded ? 'calc(50% - 12px)' : 8 }}
                      className={cn(
                        'flex h-11 w-full items-center gap-2.5 rounded-[var(--radius-md)] pe-2 text-start',
                        'transition-[padding,background-color] duration-[var(--duration-normal)] hover:bg-[var(--ds-layer-hover)]',
                        'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ds-focus-ring)]',
                      )}
                    >
                      <Avatar name={account.name} src={account.src} size="sm" />
                      <span className={cn('min-w-0 flex-1 transition-opacity', folded && 'opacity-0')}>
                        <span className="block truncate text-body-sm text-[var(--ds-fg)]">{account.name}</span>
                        {account.detail && <span className="block truncate text-caption text-[var(--ds-fg-muted)]">{account.detail}</span>}
                      </span>
                      <ChevronsUpDown size={14} aria-hidden className={cn('shrink-0 text-[var(--ds-fg-muted)] transition-opacity', folded && 'opacity-0')} />
                    </button>
                  </>
                )}
              >
                {(close) => <MenuList label="Account" items={account.menu ?? []} onClose={close} />}
              </Popover>
            </div>
          )}
        </div>
      )}
    </aside>
  )
}

/** The brand: home, where it links anywhere. */
function BrandLink({ href, ...rest }: { href?: string; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return href ? <a href={href} {...rest} /> : <div {...rest} />
}

/** Holds the sidebar open while the menu it sits in is up. */
function HoldWhile({ open, hold }: { open: boolean; hold: (on: boolean) => void }) {
  React.useEffect(() => {
    if (!open) return
    hold(true)
    return () => hold(false)
  }, [open, hold])
  return null
}
