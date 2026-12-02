import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS, toCss } from './flex'

describe('toCss', () => {
  it('writes the default settings', () => {
    expect(toCss(DEFAULT_SETTINGS)).toBe(
      [
        '.container {',
        '  display: flex;',
        '  flex-direction: row;',
        '  flex-wrap: nowrap;',
        '  justify-content: flex-start;',
        '  align-items: stretch;',
        '  gap: 8px;',
        '}',
      ].join('\n'),
    )
  })

  it('uses the chosen direction', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, direction: 'column-reverse' })).toContain(
      'flex-direction: column-reverse;',
    )
  })

  it('uses the chosen flex-wrap', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, wrap: 'wrap-reverse' })).toContain('flex-wrap: wrap-reverse;')
  })

  it('uses the chosen justify-content', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, justifyContent: 'space-between' })).toContain(
      'justify-content: space-between;',
    )
  })

  it('uses the chosen align-items', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, alignItems: 'baseline' })).toContain('align-items: baseline;')
  })

  it('includes align-content when items wrap', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, wrap: 'wrap', alignContent: 'center' })).toContain(
      'align-content: center;',
    )
  })

  it('leaves out align-content when items cannot wrap, since it would do nothing', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, wrap: 'nowrap', alignContent: 'center' })).not.toContain(
      'align-content',
    )
  })

  it('writes the gap in pixels', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, gap: 24 })).toContain('gap: 24px;')
  })

  it('writes a zero gap without a unit', () => {
    expect(toCss({ ...DEFAULT_SETTINGS, gap: 0 })).toContain('gap: 0;')
  })
})
