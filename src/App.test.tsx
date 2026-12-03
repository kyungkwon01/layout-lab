import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(() => cleanup())

const css = () => document.querySelector('pre')!.textContent ?? ''
const boxCount = () => screen.getAllByRole('button', { name: /^Box \d+$/ }).length

describe('App', () => {
  it('applies a preset: container settings, box count and box settings', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /^Sticky footer/ }))

    expect(css()).toContain('flex-direction: column;')
    expect(css()).toContain('.item-2 {\n  flex-grow: 1;\n}')
    expect(boxCount()).toBe(3)
  })

  it('Reset all goes back to the defaults', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /^Sidebar/ }))

    fireEvent.click(screen.getByRole('button', { name: 'Reset all' }))

    expect(css()).toContain('flex-direction: row;')
    expect(css()).not.toContain('.item-')
    expect(boxCount()).toBe(5)
  })

  it('Reset box clears only the selected box', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /^Sidebar/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Box 1' }))

    fireEvent.click(screen.getByRole('button', { name: 'Reset box' }))

    expect(css()).not.toContain('.item-1')
    expect(css()).toContain('.item-2 {\n  flex-grow: 1;\n}')
  })

  it('labels the axis arrows, and swaps them for column', () => {
    render(<App />)
    expect(screen.getByRole('img', { name: 'main axis, left to right' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'cross axis, top to bottom' })).toBeTruthy()

    fireEvent.click(screen.getByRole('radio', { name: 'column-reverse' }))

    expect(screen.getByRole('img', { name: 'main axis, bottom to top' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'cross axis, left to right' })).toBeTruthy()
  })
})
