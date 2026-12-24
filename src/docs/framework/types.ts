import type { ReactNode } from 'react'
import type { Lang } from './highlight'

/* ===========================================================================
   THE PAGE CONTRACT
   Every page in this Bible is the same nine sections in the same order, and
   the first of them is the running component. That is not a stylistic choice
   — it is what makes the reference usable. Once a developer learns where
   "don't" lives, they know it for all 60 pages, and looking something up
   stops costing attention.

   A section is omitted only when it is genuinely inapplicable (a color ramp
   has no "recommended sizes"). Never omit one because it was hard to write.
   ======================================================================== */

export interface DocMeta {
  id: string
  title: string
  /**
   * @deprecated The breadcrumb is derived from `nav.ts`, which is the single
   * source of truth for where a page lives. Kept only so existing pages keep
   * compiling; it is used solely as a fallback for a page missing from NAV.
   */
  group?: string
  /** One line, shown under the title and in search results. */
  tagline: string
  status?: 'stable' | 'beta' | 'draft' | 'deprecated'
  /** Extra terms the search should match on. */
  keywords?: string[]
  /** Sidebar sub-entries that jump to an anchor inside this page. */
  jumps?: { id: string; label: string }[]
}

/* -- Overview (retired — no longer rendered, see DocSpec.overview) --------- */
export interface Overview {
  purpose: string
  whenToUse: string[]
  whenNotToUse: { text: string; instead?: string; to?: string }[]
  /** The UX argument. Why this component exists at all. */
  reasoning: ReactNode
}

/* -- 1. Live preview ------------------------------------------------------ */
export interface PreviewSpec {
  /** The interactive playground. Real controls, real state. */
  render: ReactNode
  /** Named example blocks shown under the playground. */
  examples?: { id: string; title: string; description?: string; render: ReactNode }[]
  /**
   * Anchors inside the playground that "On this page" should list under Live
   * preview. A page whose preview is one long comparison otherwise gets a
   * single entry pointing at the top of all of it, and the reader who came for
   * the fourth variation has to find it by scrolling. `depth: 2` nests one
   * under another. Every id must exist on an element in the render.
   */
  contents?: { id: string; title: string; depth?: 1 | 2 }[]
  /** The interaction-state matrix. Each cell shows one state, rendered live. */
  states?: { label: string; note?: string; render: ReactNode }[]
}

/* -- 2. Anatomy ----------------------------------------------------------- */
export interface AnatomyPart {
  n: number
  label: string
  value?: string
  note: string
  /** Which measurement family this part belongs to. Colors the marker. */
  kind?: 'space' | 'size' | 'color' | 'type' | 'shape' | 'motion'
}
export interface AnatomySpec {
  render: ReactNode
  parts: AnatomyPart[]
  caption?: string
}

/* -- 3. Design tokens ----------------------------------------------------- */
export type TokenCategory = 'color' | 'spacing' | 'radius' | 'shadow' | 'typography' | 'motion'
export interface TokenUse {
  category: TokenCategory
  token: string
  value?: string
  usedFor: string
  /**
   * Optional sub-heading within the category — "Surfaces", "Interaction layers",
   * "Foreground". Long color lists are unreadable as one flat table; short ones
   * are fine, so this is opt-in and pages that omit it render unchanged.
   */
  group?: string
}

/* -- 4. Recommended sizes ------------------------------------------------- */
export interface SizeRow {
  name: string
  height?: string
  padding?: string
  radius?: string
  icon?: string
  gap?: string
  type?: string
  minWidth?: string
  maxWidth?: string
  touch?: string
  use: string
}

/* -- Decision tables ------------------------------------------------------ */
/**
 * A choice set out as rows: the situation on the left, the answer beside it.
 * Data rather than JSX, so the same rows can be read outside the site.
 */
export interface DecisionTable {
  id: string
  title: string
  description?: string
  columns: string[]
  /** One string per column. The first column is the row's heading. */
  rows: string[][]
}

/** Where a page's rules were checked. Only pages that were actually read. */
export interface SourceLink {
  name: string
  url: string
}

/* -- 5 & 6. Do / Don't ---------------------------------------------------- */
export interface Guidance {
  title: string
  why: string
  render?: ReactNode
}

/* -- 7. Accessibility ----------------------------------------------------- */
export interface A11ySpec {
  contrast: string[]
  keyboard: { keys: string; does: string }[]
  aria: { attr: string; on: string; note: string }[]
  focus: string
  screenReader: string[]
  touch: string
  /** WCAG success criteria this component is responsible for. */
  criteria?: { id: string; name: string; level: 'A' | 'AA' | 'AAA' }[]
}

/* -- 8. Code -------------------------------------------------------------- */
export interface ApiProp {
  name: string
  type: string
  default?: string
  required?: boolean
  description: string
}
export interface CodeSpec {
  usage?: { lang: Lang; code: string; caption?: string }
  html?: { lang: Lang; code: string; caption?: string }
  css?: { lang: Lang; code: string; caption?: string }
  api?: { name: string; props: ApiProp[] }[]
}

/* -- 9. Notes ------------------------------------------------------------- */
export interface NotesSpec {
  tips?: string[]
  performance?: string[]
  mistakes?: string[]
  realWorld?: string[]
}

export interface DocSpec {
  meta: DocMeta
  /**
   * No longer rendered — the page opens on the live preview instead. Existing
   * pages keep their copy so it can be reinstated or moved without rewriting
   * it; new pages may omit it.
   */
  overview?: Overview
  preview?: PreviewSpec
  /**
   * Sections that open the page, in place of a live preview. For a page that
   * documents a body of values rather than a component — a theme sheet has
   * nothing to "preview": there are no controls to change and no states to put
   * it in, and calling its first section one promises a playground it is not.
   *
   * Numbered and listed in "On this page" like every other section, and
   * rendered before Do. A page has these or a `preview`, not both.
   */
  sheet?: { id: string; title: string; description?: string; render: ReactNode }[]
  /**
   * A design sheet drawn as one board: its own masthead (which carries the
   * page's h1), then numbered cards several across. It takes the full width
   * of the page and has no "On this page" — the numbered cards are their own
   * map. Called with the page's navigation, so a sheet can link to its sibling.
   */
  board?: (ctx: { onNavigate: (id: string) => void }) => ReactNode
  anatomy?: AnatomySpec
  /**
   * Renders the complete theme palette — every primitive ramp and every
   * semantic token — above the page's own token table. Opt-in: it belongs on
   * the foundation pages that own the palette, not on every component page.
   */
  palette?: boolean
  tokens?: TokenUse[]
  sizes?: SizeRow[]
  /** Choices set out as tables, each a section of its own, before Do. */
  tables?: DecisionTable[]
  do?: Guidance[]
  dont?: Guidance[]
  a11y?: A11ySpec
  code?: CodeSpec
  notes?: NotesSpec
  /** The professional references behind the page's rules. Always last. */
  sources?: SourceLink[]
  /** Free-form sections appended after Notes. Used by Foundations pages. */
  appendix?: { id: string; title: string; description?: string; render: ReactNode }[]
}

export function defineDoc(spec: DocSpec): DocSpec {
  return spec
}
