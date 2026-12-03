// Everything about the flexbox settings lives here: the allowed values,
// the defaults, and how to turn settings into CSS. No React in this file,
// so it's easy to test and easy to grow one property at a time.

// ===================== Container settings =====================

export const FLEX_DIRECTIONS = ['row', 'row-reverse', 'column', 'column-reverse'] as const

export type FlexDirection = (typeof FLEX_DIRECTIONS)[number]

/** Whether items squeeze onto one line (nowrap) or flow onto new lines. */
export const FLEX_WRAPS = ['nowrap', 'wrap', 'wrap-reverse'] as const

export type FlexWrap = (typeof FLEX_WRAPS)[number]

/** Spreads items along the MAIN axis (the direction items flow). */
export const JUSTIFY_CONTENTS = [
  'flex-start',
  'center',
  'flex-end',
  'space-between',
  'space-around',
  'space-evenly',
] as const

export type JustifyContent = (typeof JUSTIFY_CONTENTS)[number]

/** Lines items up on the CROSS axis (across the direction items flow). */
export const ALIGN_ITEMS = ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'] as const

export type AlignItems = (typeof ALIGN_ITEMS)[number]

/**
 * Spreads whole LINES on the cross axis, the way justify-content spreads
 * items on the main axis. With only one line there's nothing to spread,
 * so it does nothing unless items wrap.
 */
export const ALIGN_CONTENTS = [
  'stretch',
  'flex-start',
  'center',
  'flex-end',
  'space-between',
  'space-around',
  'space-evenly',
] as const

export type AlignContent = (typeof ALIGN_CONTENTS)[number]

/** Space between items, in pixels. Steps of 4 match common design spacing scales. */
export const GAP_RANGE = { min: 0, max: 48, step: 4 } as const

/**
 * How many boxes the preview shows. This isn't CSS (in a real project the
 * number of items comes from your HTML), so it isn't in FlexSettings and
 * never appears in the copied code.
 */
export const ITEM_COUNT_RANGE = { min: 1, max: 12, step: 1 } as const

export const DEFAULT_ITEM_COUNT = 5

export interface FlexSettings {
  direction: FlexDirection
  wrap: FlexWrap
  justifyContent: JustifyContent
  alignItems: AlignItems
  alignContent: AlignContent
  gap: number
}

export const DEFAULT_SETTINGS: FlexSettings = {
  direction: 'row',
  wrap: 'nowrap',
  justifyContent: 'flex-start',
  alignItems: 'stretch',
  alignContent: 'stretch',
  gap: 8,
}

/** True when align-content can have an effect: items must be allowed to wrap. */
export function alignContentApplies(settings: FlexSettings): boolean {
  return settings.wrap !== 'nowrap'
}

// ===================== Item (single box) settings =====================

/**
 * How much of the leftover space on the main axis a box takes. 0 means
 * "none". If one box has 1 and another has 2, the second gets twice as
 * much of the leftover space as the first.
 */
export const FLEX_GROW_RANGE = { min: 0, max: 5, step: 1 } as const

/**
 * How much a box gives up when the boxes don't fit on the main axis. The
 * default is 1, so every box shrinks a little. 0 means "never shrink
 * below my flex-basis". Bigger boxes give up more, because the amount is
 * weighted by each box's flex-basis as well as its flex-shrink.
 */
export const FLEX_SHRINK_RANGE = { min: 0, max: 5, step: 1 } as const

/**
 * A box's starting size on the main axis, before leftover space is shared
 * out. 'auto' means "use the box's content size". Set two boxes to
 * flex-basis: 0 and they grow by exactly their flex-grow ratio, though a box
 * can never get smaller than its own padding, so padding still counts.
 */
export type FlexBasis = 'auto' | number

/** flex-basis sizes, in pixels. The slider has one extra stop below min for 'auto'. */
export const FLEX_BASIS_RANGE = { min: 0, max: 240, step: 20 } as const

/** Slider position for a basis: 'auto' sits one step below 0. */
export function basisToSlider(basis: FlexBasis): number {
  return basis === 'auto' ? FLEX_BASIS_RANGE.min - FLEX_BASIS_RANGE.step : basis
}

export function sliderToBasis(position: number): FlexBasis {
  return position < FLEX_BASIS_RANGE.min ? 'auto' : position
}

/** As written in CSS: `auto`, `0` (no unit needed), or `120px`. */
export function formatBasis(basis: FlexBasis): string {
  if (basis === 'auto') return 'auto'
  return basis === 0 ? '0' : `${basis}px`
}

/**
 * Where a box sits in the line. Boxes are placed from the lowest order to
 * the highest; ties keep their HTML order. Every box starts at 0, so -1
 * moves a box to the front and 1 moves it to the end.
 */
export const ORDER_RANGE = { min: -5, max: 5, step: 1 } as const

/** Overrides the container's align-items for one box. 'auto' means "follow the container". */
export const ALIGN_SELFS = ['auto', 'stretch', 'flex-start', 'center', 'flex-end', 'baseline'] as const

export type AlignSelf = (typeof ALIGN_SELFS)[number]

export interface ItemSettings {
  grow: number
  shrink: number
  basis: FlexBasis
  order: number
  alignSelf: AlignSelf
}

export const DEFAULT_ITEM_SETTINGS: ItemSettings = {
  grow: 0,
  shrink: 1,
  basis: 'auto',
  order: 0,
  alignSelf: 'auto',
}

/** Settings for individual boxes, keyed by box number (1, 2, 3...). Boxes not listed use the defaults. */
export type ItemSettingsMap = Partial<Record<number, ItemSettings>>

export function getItemSettings(items: ItemSettingsMap, itemNumber: number): ItemSettings {
  return items[itemNumber] ?? DEFAULT_ITEM_SETTINGS
}

// ===================== CSS output =====================

function containerCss(settings: FlexSettings): string {
  return [
    '.container {',
    '  display: flex;',
    `  flex-direction: ${settings.direction};`,
    `  flex-wrap: ${settings.wrap};`,
    `  justify-content: ${settings.justifyContent};`,
    `  align-items: ${settings.alignItems};`,
    // Leave out a line that would do nothing, so the copied CSS stays honest.
    ...(alignContentApplies(settings) ? [`  align-content: ${settings.alignContent};`] : []),
    // Zero needs no unit in CSS, so write `gap: 0` rather than `gap: 0px`.
    `  gap: ${settings.gap === 0 ? '0' : `${settings.gap}px`};`,
    '}',
  ].join('\n')
}

/** A rule for one box, or null when the box only uses default settings. */
function itemCss(itemNumber: number, item: ItemSettings): string | null {
  const lines: string[] = []
  if (item.grow !== DEFAULT_ITEM_SETTINGS.grow) lines.push(`  flex-grow: ${item.grow};`)
  if (item.shrink !== DEFAULT_ITEM_SETTINGS.shrink) lines.push(`  flex-shrink: ${item.shrink};`)
  if (item.basis !== DEFAULT_ITEM_SETTINGS.basis) lines.push(`  flex-basis: ${formatBasis(item.basis)};`)
  if (item.order !== DEFAULT_ITEM_SETTINGS.order) lines.push(`  order: ${item.order};`)
  if (item.alignSelf !== DEFAULT_ITEM_SETTINGS.alignSelf) lines.push(`  align-self: ${item.alignSelf};`)
  if (lines.length === 0) return null
  return [`.item-${itemNumber} {`, ...lines, '}'].join('\n')
}

/**
 * The settings as CSS the user can copy into their own project: the
 * container rule, then a rule for each visible box that has its own settings.
 */
export function toCss(settings: FlexSettings, items: ItemSettingsMap = {}, itemCount = Infinity): string {
  const itemRules = Object.keys(items)
    .map(Number)
    .filter((itemNumber) => itemNumber <= itemCount)
    .sort((a, b) => a - b)
    .map((itemNumber) => itemCss(itemNumber, getItemSettings(items, itemNumber)))
    .filter((rule) => rule !== null)

  return [containerCss(settings), ...itemRules].join('\n\n')
}

// ===================== Axes =====================

/**
 * The main axis is the way items flow (set by flex-direction). The cross
 * axis runs across it. Which one is horizontal depends on the direction,
 * and that's the most common source of flexbox confusion.
 */
export type AxisName = 'main' | 'cross'

export interface AxisInfo {
  axis: AxisName
  /** True when it runs right-to-left (horizontal) or bottom-to-top (vertical). */
  reversed: boolean
}

/** Which axis runs across (x) and down (y) the preview, and which way each one points. */
export function axes(settings: FlexSettings): { x: AxisInfo; y: AxisInfo } {
  const isRow = settings.direction === 'row' || settings.direction === 'row-reverse'
  const main: AxisInfo = { axis: 'main', reversed: settings.direction.endsWith('-reverse') }
  // wrap-reverse flips the cross axis: new lines stack the other way, and
  // flex-start / flex-end swap sides on the cross axis.
  const cross: AxisInfo = { axis: 'cross', reversed: settings.wrap === 'wrap-reverse' }
  return isRow ? { x: main, y: cross } : { x: cross, y: main }
}

// ===================== Whole layouts and presets =====================

/** Everything the preview shows: container settings, box count and box settings. */
export interface Layout {
  settings: FlexSettings
  itemCount: number
  items: ItemSettingsMap
}

export const DEFAULT_LAYOUT: Layout = {
  settings: DEFAULT_SETTINGS,
  itemCount: DEFAULT_ITEM_COUNT,
  items: {},
}

export interface Preset extends Layout {
  name: string
  description: string
}

/** Box settings where only the listed properties differ from the defaults. */
function box(settings: Partial<ItemSettings>): ItemSettings {
  return { ...DEFAULT_ITEM_SETTINGS, ...settings }
}

/** Real layouts people build with flexbox. Each one is a starting point the user can keep changing. */
export const PRESETS: readonly Preset[] = [
  {
    name: 'Centered',
    description: 'One box, centered both ways.',
    settings: { ...DEFAULT_SETTINGS, justifyContent: 'center', alignItems: 'center' },
    itemCount: 1,
    items: {},
  },
  {
    name: 'Navbar',
    description: 'Logo, links and a button, pushed to the edges.',
    settings: { ...DEFAULT_SETTINGS, justifyContent: 'space-between', alignItems: 'center', gap: 16 },
    itemCount: 3,
    items: {},
  },
  {
    name: 'Card row',
    description: 'Cards that share each row and wrap when there’s no room.',
    settings: { ...DEFAULT_SETTINGS, wrap: 'wrap', gap: 16 },
    itemCount: 6,
    items: Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [n, box({ grow: 1, basis: 140 })])),
  },
  {
    name: 'Sidebar',
    description: 'A fixed-width sidebar, with content filling the rest.',
    settings: { ...DEFAULT_SETTINGS, gap: 16 },
    itemCount: 2,
    items: { 1: box({ shrink: 0, basis: 120 }), 2: box({ grow: 1 }) },
  },
  {
    name: 'Sticky footer',
    description: 'Header, content, footer. The content grows to push the footer down.',
    settings: { ...DEFAULT_SETTINGS, direction: 'column' },
    itemCount: 3,
    items: { 2: box({ grow: 1 }) },
  },
]
