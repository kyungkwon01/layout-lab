import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { OptionGroup } from './OptionGroup'

afterEach(() => cleanup())

const OPTIONS = ['stretch', 'center'] as const

describe('OptionGroup', () => {
  it('is a named radio group that reports the chosen option', () => {
    const onChange = vi.fn()
    render(<OptionGroup label="align-content" options={OPTIONS} value="stretch" onChange={onChange} />)

    expect(screen.getByRole('group', { name: 'align-content' })).toBeTruthy()
    fireEvent.click(screen.getByRole('radio', { name: 'center' }))
    expect(onChange).toHaveBeenCalledWith('center')
  })

  it('links a hint to the group so screen readers read it', () => {
    render(
      <OptionGroup
        label="align-content"
        options={OPTIONS}
        value="stretch"
        onChange={() => {}}
        hint="Only works when items wrap."
      />,
    )

    const group = screen.getByRole('group', { name: 'align-content' })
    const hint = screen.getByText('Only works when items wrap.')
    expect(group.getAttribute('aria-describedby')).toBe(hint.id)
  })

  it('has no description without a hint', () => {
    render(<OptionGroup label="align-content" options={OPTIONS} value="stretch" onChange={() => {}} />)

    expect(screen.getByRole('group', { name: 'align-content' }).hasAttribute('aria-describedby')).toBe(false)
  })
})
