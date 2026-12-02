import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RangeControl } from './RangeControl'

afterEach(() => cleanup())

describe('RangeControl', () => {
  it('is labelled and reads its value with the unit', () => {
    render(<RangeControl label="gap" value={8} min={0} max={48} step={4} unit="px" onChange={() => {}} />)

    const slider = screen.getByRole('slider', { name: 'gap' })
    expect(slider.getAttribute('aria-valuetext')).toBe('8 px')
  })

  it('reads a plain number when there is no unit', () => {
    render(<RangeControl label="items" value={5} min={1} max={12} step={1} onChange={() => {}} />)

    expect(screen.getByRole('slider', { name: 'items' }).getAttribute('aria-valuetext')).toBe('5')
  })

  it('reports the new value as a number', () => {
    const onChange = vi.fn()
    render(<RangeControl label="gap" value={8} min={0} max={48} step={4} unit="px" onChange={onChange} />)

    fireEvent.change(screen.getByRole('slider', { name: 'gap' }), { target: { value: '24' } })

    expect(onChange).toHaveBeenCalledWith(24)
  })
})
