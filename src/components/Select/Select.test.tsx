import { createRef, useState } from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Select, SelectGroup, SelectItem, SelectSeparator } from './Select'

const realms = [
  <SelectItem key="r" value="rivendell">
    Rivendell
  </SelectItem>,
  <SelectItem key="l" value="lothlorien">
    Lothlórien
  </SelectItem>,
  <SelectItem key="m" value="mirkwood">
    Mirkwood
  </SelectItem>,
]

describe('Select', () => {
  it('renders a combobox named by its label, showing the placeholder', () => {
    render(
      <Select label="Realm" placeholder="Choose a realm">
        {realms}
      </Select>,
    )
    const field = screen.getByRole('combobox', { name: 'Realm' })
    expect(field).toHaveTextContent('Choose a realm')
    expect(field).toHaveAttribute('aria-expanded', 'false')
  })

  it('takes its name from aria-label when there is no visible label', () => {
    render(<Select aria-label="Realm">{realms}</Select>)
    expect(screen.getByRole('combobox', { name: 'Realm' })).toBeInTheDocument()
  })

  it('shows the default value', () => {
    render(
      <Select label="Realm" defaultValue="lothlorien">
        {realms}
      </Select>,
    )
    expect(screen.getByRole('combobox', { name: 'Realm' })).toHaveTextContent('Lothlórien')
  })

  it('opens a listbox of options and marks the chosen one', async () => {
    const user = userEvent.setup()
    render(
      <Select label="Realm" defaultValue="mirkwood">
        {realms}
      </Select>,
    )
    await user.click(screen.getByRole('combobox', { name: 'Realm' }))
    const listbox = screen.getByRole('listbox')
    expect(within(listbox).getAllByRole('option')).toHaveLength(3)
    expect(screen.getByRole('option', { name: 'Mirkwood' })).toHaveAttribute('aria-selected', 'true')
  })

  it('chooses an option on click, closes, and reports the value', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Select label="Realm" onValueChange={onValueChange}>
        {realms}
      </Select>,
    )
    const field = screen.getByRole('combobox', { name: 'Realm' })
    await user.click(field)
    await user.click(screen.getByRole('option', { name: 'Lothlórien' }))
    expect(onValueChange).toHaveBeenCalledWith('lothlorien')
    expect(field).toHaveTextContent('Lothlórien')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('is used with the keyboard alone', async () => {
    const user = userEvent.setup()
    render(
      <Select label="Realm" defaultValue="rivendell">
        {realms}
      </Select>,
    )
    const field = screen.getByRole('combobox', { name: 'Realm' })
    await user.tab()
    expect(field).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    await user.keyboard('{ArrowDown}{Enter}')
    expect(field).toHaveTextContent('Lothlórien')
    expect(field).toHaveFocus()
  })

  it('closes on Escape without changing the value', async () => {
    const user = userEvent.setup()
    render(
      <Select label="Realm" defaultValue="rivendell">
        {realms}
      </Select>,
    )
    const field = screen.getByRole('combobox', { name: 'Realm' })
    await user.click(field)
    await user.keyboard('{ArrowDown}{Escape}')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(field).toHaveTextContent('Rivendell')
  })

  it('follows a controlled value', async () => {
    const user = userEvent.setup()
    function Controlled() {
      const [value, setValue] = useState('rivendell')
      return (
        <>
          <Select label="Realm" value={value} onValueChange={setValue}>
            {realms}
          </Select>
          <output>{value}</output>
        </>
      )
    }
    render(<Controlled />)
    await user.click(screen.getByRole('combobox', { name: 'Realm' }))
    await user.click(screen.getByRole('option', { name: 'Mirkwood' }))
    expect(screen.getByRole('status')).toHaveTextContent('mirkwood')
  })

  it('does not open when disabled', async () => {
    const user = userEvent.setup()
    render(
      <Select label="Realm" disabled>
        {realms}
      </Select>,
    )
    const field = screen.getByRole('combobox', { name: 'Realm' })
    expect(field).toBeDisabled()
    await user.click(field)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('skips a disabled option', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Select label="Realm" onValueChange={onValueChange}>
        <SelectItem value="rivendell">Rivendell</SelectItem>
        <SelectItem value="moria" disabled>
          Khazad-dûm
        </SelectItem>
      </Select>,
    )
    await user.click(screen.getByRole('combobox', { name: 'Realm' }))
    const closed = screen.getByRole('option', { name: 'Khazad-dûm' })
    expect(closed).toHaveAttribute('aria-disabled', 'true')
    await user.click(closed)
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('names groups by their label', async () => {
    const user = userEvent.setup()
    render(
      <Select label="Dwelling">
        <SelectGroup label="Elves">
          <SelectItem value="rivendell">Rivendell</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup label="Dwarves">
          <SelectItem value="erebor">Erebor</SelectItem>
        </SelectGroup>
      </Select>,
    )
    await user.click(screen.getByRole('combobox', { name: 'Dwelling' }))
    expect(screen.getByRole('group', { name: 'Elves' })).toContainElement(screen.getByRole('option', { name: 'Rivendell' }))
    expect(screen.getByRole('group', { name: 'Dwarves' })).toBeInTheDocument()
  })

  it('reads out the hint and the error, and marks the field invalid', () => {
    render(
      <Select label="Realm" hint="Where you rest tonight" error="Choose a realm">
        {realms}
      </Select>,
    )
    const field = screen.getByRole('combobox', { name: 'Realm' })
    expect(field).toHaveAccessibleDescription('Choose a realm Where you rest tonight')
    expect(field).toHaveAttribute('aria-invalid', 'true')
  })

  it('exposes size and frame as data attributes', () => {
    const { container } = render(
      <Select label="Realm" size="lg" frame="box">
        {realms}
      </Select>,
    )
    expect(container.firstChild).toHaveAttribute('data-size', 'lg')
    expect(container.firstChild).toHaveAttribute('data-frame', 'box')
  })

  it('submits the value with a form under its name', () => {
    render(
      <form aria-label="Journey">
        <Select label="Realm" name="realm" defaultValue="mirkwood">
          {realms}
        </Select>
      </form>,
    )
    const data = new FormData(screen.getByRole('form', { name: 'Journey' }) as HTMLFormElement)
    expect(data.get('realm')).toBe('mirkwood')
  })

  it('takes its reading direction from the page when none is given', async () => {
    const user = userEvent.setup()
    render(
      <div dir="rtl">
        <Select label="Realm">{realms}</Select>
      </div>,
    )
    const field = screen.getByRole('combobox', { name: 'Realm' })
    expect(field).toHaveAttribute('dir', 'rtl')
    await user.click(field)
    expect(screen.getByRole('listbox').closest('[dir]')).toHaveAttribute('dir', 'rtl')
  })

  it('keeps a direction it is given', () => {
    render(
      <div dir="rtl">
        <Select label="Realm" dir="ltr">
          {realms}
        </Select>
      </div>,
    )
    expect(screen.getByRole('combobox', { name: 'Realm' })).toHaveAttribute('dir', 'ltr')
  })

  it('forwards the ref to the field button and puts className on the wrapper', () => {
    const ref = createRef<HTMLButtonElement>()
    const { container } = render(
      <Select ref={ref} label="Realm" className="custom">
        {realms}
      </Select>,
    )
    expect(ref.current).toBe(screen.getByRole('combobox', { name: 'Realm' }))
    expect(container.firstChild).toHaveClass('custom')
  })
})
