// Everything about the flexbox settings lives here: the allowed values,
// the defaults, and how to turn settings into CSS. No React in this file,
// so it's easy to test and easy to grow one property at a time.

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

/** The settings as CSS the user can copy into their own project. */
export function toCss(settings: FlexSettings): string {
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
