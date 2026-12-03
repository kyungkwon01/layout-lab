import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_SETTINGS } from '../flex'
import { Preview } from './Preview'

afterEach(() => cleanup())

describe('Preview boxes', () => {
  it('are buttons that select a box when clicked', () => {
    const onSelect = vi.fn()
    render(<Preview settings={DEFAULT_SETTINGS} itemCount={3} items={{}} selected={null} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole('button', { name: 'Box 2' }))

    expect(onSelect).toHaveBeenCalledWith(2)
  })

  it('mark the selected box as pressed, and deselect it on a second click', () => {
    const onSelect = vi.fn()
    render(<Preview settings={DEFAULT_SETTINGS} itemCount={3} items={{}} selected={2} onSelect={onSelect} />)

    const box = screen.getByRole('button', { name: 'Box 2' })
    expect(box.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: 'Box 1' }).getAttribute('aria-pressed')).toBe('false')

    fireEvent.click(box)
    expect(onSelect).toHaveBeenCalledWith(null)
  })

  it('apply a box’s own flex-grow', () => {
    render(
      <Preview settings={DEFAULT_SETTINGS} itemCount={3} items={{ 3: { grow: 2, shrink: 1, basis: 'auto', order: 0, alignSelf: 'auto' } }} selected={null} onSelect={() => {}} />,
    )

    expect(screen.getByRole('button', { name: 'Box 3' }).style.flexGrow).toBe('2')
  })

  it('apply a box’s own flex-shrink and flex-basis', () => {
    render(
      <Preview
        settings={DEFAULT_SETTINGS}
        itemCount={3}
        items={{ 1: { grow: 0, shrink: 0, basis: 200, order: 0, alignSelf: 'auto' } }}
        selected={null}
        onSelect={() => {}}
      />,
    )

    const box = screen.getByRole('button', { name: 'Box 1' })
    expect(box.style.flexShrink).toBe('0')
    expect(box.style.flexBasis).toBe('200px')
  })

  it('apply a box’s own order and align-self', () => {
    render(
      <Preview
        settings={DEFAULT_SETTINGS}
        itemCount={3}
        items={{ 2: { grow: 0, shrink: 1, basis: 'auto', order: -1, alignSelf: 'center' } }}
        selected={null}
        onSelect={() => {}}
      />,
    )

    const box = screen.getByRole('button', { name: 'Box 2' })
    expect(box.style.order).toBe('-1')
    expect(box.style.alignSelf).toBe('center')
  })
})
