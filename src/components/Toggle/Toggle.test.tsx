import { createRef, useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Toggle } from './Toggle'

describe('Toggle', () => {
  it('renders a toggle button named by its label, released by default', () => {
    render(<Toggle>Keep</Toggle>)
    const toggle = screen.getByRole('button', { name: 'Keep', pressed: false })
    expect(toggle).toHaveAttribute('type', 'button')
    expect(toggle).toHaveAttribute('data-state', 'off')
  })

  it('can start pressed', () => {
    render(<Toggle defaultPressed>Keep</Toggle>)
    expect(screen.getByRole('button', { name: 'Keep', pressed: true })).toHaveAttribute('data-state', 'on')
  })

  it('keeps its own state when uncontrolled and reports each change', async () => {
    const user = userEvent.setup()
    const onPressedChange = vi.fn()
    render(<Toggle onPressedChange={onPressedChange}>Keep</Toggle>)
    const toggle = screen.getByRole('button', { name: 'Keep' })

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    expect(onPressedChange.mock.calls).toEqual([[true], [false]])
  })

  it('follows the pressed prop when controlled', async () => {
    const user = userEvent.setup()
    const onPressedChange = vi.fn()
    const { rerender } = render(
      <Toggle pressed={false} onPressedChange={onPressedChange}>
        Keep
      </Toggle>,
    )
    const toggle = screen.getByRole('button', { name: 'Keep' })

    await user.click(toggle)
    expect(onPressedChange).toHaveBeenCalledWith(true)
    // Nothing changes until the owner passes the new value.
    expect(toggle).toHaveAttribute('aria-pressed', 'false')

    rerender(
      <Toggle pressed onPressedChange={onPressedChange}>
        Keep
      </Toggle>,
    )
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
  })

  it('works with state owned by its parent', async () => {
    const user = userEvent.setup()
    function Toolbar() {
      const [bold, setBold] = useState(false)
      return (
        <Toggle pressed={bold} onPressedChange={setBold}>
          Bold
        </Toggle>
      )
    }
    render(<Toolbar />)
    await user.click(screen.getByRole('button', { name: 'Bold' }))
    expect(screen.getByRole('button', { name: 'Bold', pressed: true })).toBeInTheDocument()
  })

  it('toggles from the keyboard with Space and Enter', async () => {
    const user = userEvent.setup()
    render(<Toggle>Keep</Toggle>)
    const toggle = screen.getByRole('button', { name: 'Keep' })

    await user.tab()
    expect(toggle).toHaveFocus()
    await user.keyboard(' ')
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await user.keyboard('{Enter}')
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
  })

  it('does not toggle when disabled', async () => {
    const user = userEvent.setup()
    const onPressedChange = vi.fn()
    render(
      <Toggle disabled onPressedChange={onPressedChange}>
        Keep
      </Toggle>,
    )
    const toggle = screen.getByRole('button', { name: 'Keep' })
    expect(toggle).toBeDisabled()
    await user.click(toggle)
    expect(onPressedChange).not.toHaveBeenCalled()
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onClick first, and stays as it is when the click is prevented', async () => {
    const user = userEvent.setup()
    const onPressedChange = vi.fn()
    render(
      <Toggle onClick={(event) => event.preventDefault()} onPressedChange={onPressedChange}>
        Keep
      </Toggle>,
    )
    await user.click(screen.getByRole('button', { name: 'Keep' }))
    expect(onPressedChange).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Keep' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('exposes its size and hides the ribbon from assistive technology', () => {
    const { container } = render(<Toggle size="sm">Keep</Toggle>)
    const toggle = screen.getByRole('button', { name: 'Keep' })
    expect(toggle).toHaveAttribute('data-size', 'sm')
    expect(container.querySelector('[aria-hidden="true"]')).toBeEmptyDOMElement()
  })

  it('can glow with candlelight instead of showing the ribbon', async () => {
    const user = userEvent.setup()
    const { container } = render(<Toggle indicator="glow">Keep</Toggle>)
    const toggle = screen.getByRole('button', { name: 'Keep' })
    expect(toggle).toHaveAttribute('data-indicator', 'glow')
    expect(container.querySelector('[aria-hidden="true"]')).toBeNull()

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
  })

  it('forwards its ref to the button', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Toggle ref={ref}>Keep</Toggle>)
    expect(ref.current).toBe(screen.getByRole('button', { name: 'Keep' }))
  })

  it('merges className and passes native props through', () => {
    render(
      <Toggle className="custom" aria-label="Bold text" title="Bold">
        B
      </Toggle>,
    )
    const toggle = screen.getByRole('button', { name: 'Bold text' })
    expect(toggle).toHaveClass('custom')
    expect(toggle).toHaveAttribute('title', 'Bold')
  })
})
