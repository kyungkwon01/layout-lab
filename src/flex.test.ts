import { describe, expect, it } from 'vitest'
import { axes, basisToSlider, DEFAULT_SETTINGS, PRESETS, sliderToBasis, toCss } from './flex'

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

describe('toCss with box settings', () => {
  it('adds a rule for a box with its own flex-grow, after the container rule', () => {
    const css = toCss(DEFAULT_SETTINGS, { 3: { grow: 2, shrink: 1, basis: 'auto', order: 0, alignSelf: 'auto' } }, 5)
    expect(css.endsWith('}\n\n.item-3 {\n  flex-grow: 2;\n}')).toBe(true)
  })

  it('leaves out boxes that only use default settings', () => {
    expect(toCss(DEFAULT_SETTINGS, { 2: { grow: 0, shrink: 1, basis: 'auto', order: 0, alignSelf: 'auto' } }, 5)).not.toContain('.item-2')
  })

  it('lists box rules in box order', () => {
    const css = toCss(DEFAULT_SETTINGS, { 4: { grow: 1, shrink: 1, basis: 'auto', order: 0, alignSelf: 'auto' }, 1: { grow: 3, shrink: 1, basis: 'auto', order: 0, alignSelf: 'auto' } }, 5)
    expect(css.indexOf('.item-1')).toBeLessThan(css.indexOf('.item-4'))
  })

  it('leaves out boxes hidden by the item count', () => {
    expect(toCss(DEFAULT_SETTINGS, { 8: { grow: 1, shrink: 1, basis: 'auto', order: 0, alignSelf: 'auto' } }, 5)).not.toContain('.item-8')
  })
})

describe('flex-basis', () => {
  it('writes px sizes, a unitless 0, and leaves out auto', () => {
    expect(toCss(DEFAULT_SETTINGS, { 1: { grow: 0, shrink: 1, basis: 120, order: 0, alignSelf: 'auto' } }, 5)).toContain('.item-1 {\n  flex-basis: 120px;\n}')
    expect(toCss(DEFAULT_SETTINGS, { 1: { grow: 0, shrink: 1, basis: 0, order: 0, alignSelf: 'auto' } }, 5)).toContain('  flex-basis: 0;')
    expect(toCss(DEFAULT_SETTINGS, { 1: { grow: 0, shrink: 1, basis: 'auto', order: 0, alignSelf: 'auto' } }, 5)).not.toContain('.item-1')
  })

  it('puts flex-grow and flex-basis in one rule', () => {
    expect(toCss(DEFAULT_SETTINGS, { 2: { grow: 1, shrink: 1, basis: 0, order: 0, alignSelf: 'auto' } }, 5)).toContain(
      '.item-2 {\n  flex-grow: 1;\n  flex-basis: 0;\n}',
    )
  })

  it('maps auto to the slider stop below 0, and back', () => {
    expect(basisToSlider('auto')).toBe(-20)
    expect(sliderToBasis(-20)).toBe('auto')
    expect(sliderToBasis(0)).toBe(0)
    expect(sliderToBasis(basisToSlider(160))).toBe(160)
  })
})

describe('flex-shrink', () => {
  it('writes a non-default flex-shrink and leaves out the default 1', () => {
    expect(toCss(DEFAULT_SETTINGS, { 2: { grow: 0, shrink: 0, basis: 'auto', order: 0, alignSelf: 'auto' } }, 5)).toContain(
      '.item-2 {\n  flex-shrink: 0;\n}',
    )
    expect(toCss(DEFAULT_SETTINGS, { 2: { grow: 0, shrink: 1, basis: 'auto', order: 0, alignSelf: 'auto' } }, 5)).not.toContain('.item-2')
  })

  it('orders the lines like the flex shorthand: grow, shrink, basis', () => {
    expect(toCss(DEFAULT_SETTINGS, { 1: { grow: 1, shrink: 3, basis: 200, order: 0, alignSelf: 'auto' } }, 5)).toContain(
      '.item-1 {\n  flex-grow: 1;\n  flex-shrink: 3;\n  flex-basis: 200px;\n}',
    )
  })
})

describe('order and align-self', () => {
  const box = { grow: 0, shrink: 1, basis: 'auto' as const, order: 0, alignSelf: 'auto' as const }

  it('writes a non-default order, including negative numbers', () => {
    expect(toCss(DEFAULT_SETTINGS, { 4: { ...box, order: -1 } }, 5)).toContain('.item-4 {\n  order: -1;\n}')
  })

  it('writes align-self, and leaves out auto', () => {
    expect(toCss(DEFAULT_SETTINGS, { 2: { ...box, alignSelf: 'center' } }, 5)).toContain(
      '.item-2 {\n  align-self: center;\n}',
    )
    expect(toCss(DEFAULT_SETTINGS, { 2: box }, 5)).not.toContain('.item-2')
  })

  it('puts every box property in one rule, flex properties first', () => {
    expect(toCss(DEFAULT_SETTINGS, { 1: { grow: 1, shrink: 0, basis: 0, order: 2, alignSelf: 'flex-end' } }, 5)).toContain(
      '.item-1 {\n  flex-grow: 1;\n  flex-shrink: 0;\n  flex-basis: 0;\n  order: 2;\n  align-self: flex-end;\n}',
    )
  })
})

describe('axes', () => {
  it('runs the main axis across for row and down for column', () => {
    expect(axes(DEFAULT_SETTINGS)).toEqual({
      x: { axis: 'main', reversed: false },
      y: { axis: 'cross', reversed: false },
    })
    expect(axes({ ...DEFAULT_SETTINGS, direction: 'column' })).toEqual({
      x: { axis: 'cross', reversed: false },
      y: { axis: 'main', reversed: false },
    })
  })

  it('reverses the main axis for -reverse directions and the cross axis for wrap-reverse', () => {
    expect(axes({ ...DEFAULT_SETTINGS, direction: 'row-reverse' }).x.reversed).toBe(true)
    expect(axes({ ...DEFAULT_SETTINGS, direction: 'column-reverse' }).y.reversed).toBe(true)
    expect(axes({ ...DEFAULT_SETTINGS, wrap: 'wrap-reverse' }).y).toEqual({ axis: 'cross', reversed: true })
  })
})

describe('presets', () => {
  it('have unique names and only set boxes that exist', () => {
    expect(new Set(PRESETS.map((p) => p.name)).size).toBe(PRESETS.length)
    for (const preset of PRESETS) {
      for (const itemNumber of Object.keys(preset.items).map(Number)) {
        expect(itemNumber).toBeLessThanOrEqual(preset.itemCount)
      }
    }
  })

  it('Sidebar keeps a fixed-width sidebar next to growing content', () => {
    const sidebar = PRESETS.find((p) => p.name === 'Sidebar')!
    const css = toCss(sidebar.settings, sidebar.items, sidebar.itemCount)
    expect(css).toContain('.item-1 {\n  flex-shrink: 0;\n  flex-basis: 120px;\n}')
    expect(css).toContain('.item-2 {\n  flex-grow: 1;\n}')
  })
})
