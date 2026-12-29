import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Toggle } from './Toggle'

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  args: {
    children: 'Keep',
    size: 'md',
    onPressedChange: fn(),
  },
  argTypes: {
    indicator: { control: 'inline-radio', options: ['ribbon', 'glow'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    pressed: { control: 'boolean' },
    defaultPressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

const row = { display: 'flex', gap: 'var(--elven-space-4)', alignItems: 'center', flexWrap: 'wrap' } as const

/** Press it: a red ribbon drops from the top edge, like a bookmark left in a book. */
export const Playground: Story = {}

export const Pressed: Story = {
  args: { defaultPressed: true },
}

/** Pressed, the button is lit from below by candlelight that breathes a little; released, the light fades. */
export const Glow: Story = {
  render: (args) => (
    <div style={row}>
      <Toggle {...args} indicator="glow">
        Vigil
      </Toggle>
      <Toggle {...args} indicator="glow" defaultPressed>
        Vigil
      </Toggle>
      <Toggle {...args} indicator="glow" size="sm" defaultPressed>
        Small
      </Toggle>
      <Toggle {...args} indicator="glow" size="lg" defaultPressed>
        Large
      </Toggle>
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      <Toggle {...args} size="sm" defaultPressed>
        Small
      </Toggle>
      <Toggle {...args} size="md" defaultPressed>
        Medium
      </Toggle>
      <Toggle {...args} size="lg" defaultPressed>
        Large
      </Toggle>
    </div>
  ),
}

export const Disabled: Story = {
  render: (args) => (
    <div style={row}>
      <Toggle {...args} disabled>
        Released
      </Toggle>
      <Toggle {...args} disabled defaultPressed>
        Pressed
      </Toggle>
    </div>
  ),
}

/** State owned by the parent: `pressed` with `onPressedChange`. */
export const Controlled: Story = {
  render: function Render(args) {
    const [kept, setKept] = useState(false)
    return (
      <div style={row}>
        <Toggle {...args} pressed={kept} onPressedChange={setKept}>
          Keep
        </Toggle>
        <span style={{ color: 'var(--elven-color-text-muted)' }}>{kept ? 'Kept in the Red Book' : 'Not kept'}</span>
      </div>
    )
  },
}

/** A small toolbar: each toggle keeps its own state. */
export const Toolbar: Story = {
  render: (args) => (
    <div role="toolbar" aria-label="Text style" style={{ ...row, gap: 'var(--elven-space-2)' }}>
      <Toggle {...args} size="sm">
        Bold
      </Toggle>
      <Toggle {...args} size="sm" defaultPressed>
        Italic
      </Toggle>
      <Toggle {...args} size="sm">
        Rubric
      </Toggle>
    </div>
  ),
}
