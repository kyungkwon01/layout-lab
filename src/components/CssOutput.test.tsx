import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CssOutput } from './CssOutput'

// jsdom has no real clipboard, so each test puts in a fake one.
function mockClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
}

afterEach(() => cleanup())

describe('CssOutput', () => {
  it('copies the CSS and says so', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    mockClipboard(writeText)
    render(<CssOutput css=".container { display: flex; }" />)

    fireEvent.click(screen.getByRole('button', { name: 'Copy CSS' }))

    // findBy* waits for the message to appear after the async copy.
    const message = await screen.findByText('Copied!')
    expect(message.getAttribute('role')).toBe('status')
    expect(writeText).toHaveBeenCalledWith('.container { display: flex; }')
  })

  it('tells the user when copying fails', async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error('Denied')))
    render(<CssOutput css=".container {}" />)

    fireEvent.click(screen.getByRole('button', { name: 'Copy CSS' }))

    expect(await screen.findByText(/Couldn’t copy/)).toBeTruthy()
  })
})
