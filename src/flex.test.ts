import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS, toCss } from './flex'

describe('toCss', () => {
  it('writes the default settings', () => {
    expect(toCss(DEFAULT_SETTINGS)).toBe(
      [
        '.container {',
        '  display: flex;',
        '  flex-direction: row;',
        '  justify-content: flex-start;',
        '  align-items: stretch;',
        '}',
      ].join('\n'),
    )
  })

  it('uses the chosen direction', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, direction: 'column-reverse' })).toContain(
      'flex-direction: column-reverse;',
    )
  })

  it('uses the chosen justify-content', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, justifyContent: 'space-between' })).toContain(
      'justify-content: space-between;',
    )
  })

  it('uses the chosen align-items', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, alignItems: 'baseline' })).toContain('align-items: baseline;')
  })
})
