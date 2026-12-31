import { createRef, useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Switch } from './Switch'

describe('Switch', () => {
  it('renders a switch named by its label, off by default', () => {
    render(<Switch>Lamplight</Switch>)
    const toggle = screen.getByRole('switch', { name: 'Lamplight', checked: false })
    expect(toggle).toHaveAttribute('type', 'button')
    expect(toggle).toHaveAttribute('data-state', 'unchecked')
    expect(toggle).toHaveAttribute('data-variant', 'flame')
  })

  it('can start on', () => {
    render(<Switch defaultChecked>Lamplight</Switch>)
    expect(screen.getByRole('switch', { name: 'Lamplight', checked: true })).toHaveAttribute('data-state', 'checked')
  })

  it('keeps its own state when uncontrolled and reports each change', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Switch onCheckedChange={onCheckedChange}>Lamplight</Switch>)
    const toggle = screen.getByRole('switch', { name: 'Lamplight' })

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'false')
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]])
  })

  it('follows the checked prop when controlled', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    const { rerender } = render(
      <Switch checked={false} onCheckedChange={onCheckedChange}>
        Lamplight
      </Switch>,
    )
    const toggle = screen.getByRole('switch', { name: 'Lamplight' })

    await user.click(toggle)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    // Nothing changes until the owner passes the new value.
    expect(toggle).toHaveAttribute('aria-checked', 'false')

    rerender(
      <Switch checked onCheckedChange={onCheckedChange}>
        Lamplight
      </Switch>,
    )
    expect(toggle).toHaveAttribute('aria-checked', 'true')
  })

  it('works with state owned by its parent', async () => {
    const user = userEvent.setup()
    function Settings() {
      const [lit, setLit] = useState(false)
      return (
        <Switch checked={lit} onCheckedChange={setLit}>
          Lamplight
        </Switch>
      )
    }
    render(<Settings />)
    await user.click(screen.getByRole('switch', { name: 'Lamplight' }))
    expect(screen.getByRole('switch', { name: 'Lamplight', checked: true })).toBeInTheDocument()
  })

  it('turns on and off from the keyboard with Space and Enter', async () => {
    const user = userEvent.setup()
    render(<Switch>Lamplight</Switch>)
    const toggle = screen.getByRole('switch', { name: 'Lamplight' })

    await user.tab()
    expect(toggle).toHaveFocus()
    await user.keyboard(' ')
    expect(toggle).toHaveAttribute('aria-checked', 'true')
    await user.keyboard('{Enter}')
    expect(toggle).toHaveAttribute('aria-checked', 'false')
  })

  it('does not change when disabled', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(
      <Switch disabled onCheckedChange={onCheckedChange}>
        Lamplight
      </Switch>,
    )
    const toggle = screen.getByRole('switch', { name: 'Lamplight' })
    expect(toggle).toBeDisabled()
    await user.click(toggle)
    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(toggle).toHaveAttribute('aria-checked', 'false')
  })

  it('calls onClick first, and stays as it is when the click is prevented', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(
      <Switch onClick={(event) => event.preventDefault()} onCheckedChange={onCheckedChange}>
        Lamplight
      </Switch>,
    )
    await user.click(screen.getByRole('switch', { name: 'Lamplight' }))
    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(screen.getByRole('switch', { name: 'Lamplight' })).toHaveAttribute('aria-checked', 'false')
  })

  it.each(['flame', 'taper', 'lamppost', 'lantern'] as const)(
    'draws the %s look as decoration, keeping the label as the name',
    async (variant) => {
      const user = userEvent.setup()
      const { container } = render(<Switch variant={variant}>Lamplight</Switch>)
      const toggle = screen.getByRole('switch', { name: 'Lamplight' })
      expect(toggle).toHaveAttribute('data-variant', variant)
      expect(container.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull()

      await user.click(toggle)
      expect(toggle).toHaveAttribute('aria-checked', 'true')
    },
  )

  it('can be named with aria-label when it has no children', () => {
    render(<Switch aria-label="Lamplight" />)
    expect(screen.getByRole('switch', { name: 'Lamplight' })).toBeInTheDocument()
  })

  it('gives each switch its own flame gradients', () => {
    const { container } = render(
      <>
        <Switch variant="lamppost">One</Switch>
        <Switch variant="lamppost">Two</Switch>
      </>,
    )
    const ids = [...container.querySelectorAll('radialGradient')].map((gradient) => gradient.id)
    expect(ids).toHaveLength(6)
    expect(new Set(ids).size).toBe(6)
    // Both lanterns of a lamp post share one set of gradients.
    const fills = [...container.querySelectorAll('path[fill^="url(#"]')].map((path) => path.getAttribute('fill'))
    for (const fill of fills) expect(ids).toContain(fill!.slice(5, -1))
  })

  it('lets smoke rise only when a lit flame goes out', async () => {
    const user = userEvent.setup()
    render(<Switch variant="taper">Vigil</Switch>)
    const toggle = screen.getByRole('switch', { name: 'Vigil' })
    expect(toggle).not.toHaveAttribute('data-snuffed')

    await user.click(toggle)
    expect(toggle).not.toHaveAttribute('data-snuffed')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('data-snuffed')

    // Lit again, the attribute goes, so the wisp plays afresh the next time it goes out.
    await user.click(toggle)
    expect(toggle).not.toHaveAttribute('data-snuffed')
  })

  it('forwards its ref to the button', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Switch ref={ref}>Lamplight</Switch>)
    expect(ref.current).toBe(screen.getByRole('switch', { name: 'Lamplight' }))
  })

  it('merges className and passes native props through', () => {
    render(
      <Switch className="custom" title="Light the hall">
        Lamplight
      </Switch>,
    )
    const toggle = screen.getByRole('switch', { name: 'Lamplight' })
    expect(toggle).toHaveClass('custom')
    expect(toggle).toHaveAttribute('title', 'Light the hall')
  })
})
