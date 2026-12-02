// Everything about the flexbox settings lives here: the allowed values,
// the defaults, and how to turn settings into CSS. No React in this file,
// so it's easy to test and easy to grow one property at a time.

export const FLEX_DIRECTIONS = ['row', 'row-reverse', 'column', 'column-reverse'] as const

export type FlexDirection = (typeof FLEX_DIRECTIONS)[number]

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

export interface FlexSettings {
  direction: FlexDirection
  justifyContent: JustifyContent
  alignItems: AlignItems
}

export const DEFAULT_SETTINGS: FlexSettings = {
  direction: 'row',
  justifyContent: 'flex-start',
  alignItems: 'stretch',
}

/** The settings as CSS the user can copy into their own project. */
export function toCss(settings: FlexSettings): string {
  return [
    '.container {',
    '  display: flex;',
    `  flex-direction: ${settings.direction};`,
    `  justify-content: ${settings.justifyContent};`,
    `  align-items: ${settings.alignItems};`,
    '}',
  ].join('\n')
}
