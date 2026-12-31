import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Switch } from './Switch'

const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    children: 'Lamplight',
    variant: 'flame',
    onCheckedChange: fn(),
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['flame', 'taper', 'lamppost', 'lantern'] },
    checked: { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

const row = { display: 'flex', gap: 'var(--elven-space-8)', alignItems: 'flex-end', flexWrap: 'wrap' } as const
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--elven-space-4)', alignItems: 'flex-start' } as const

/** Turn it on: a flame catches on the wick and travels along the track as warm light fills it. */
export const Playground: Story = {}

export const Checked: Story = {
  args: { defaultChecked: true },
}

/** Each look, off and on. Turned off, the flame goes out with a wisp of smoke. */
export const Variants: Story = {
  render: (args) => (
    <div style={column}>
      {(['flame', 'taper', 'lamppost', 'lantern'] as const).map((variant) => (
        <div key={variant} style={row}>
          <Switch {...args} variant={variant}>
            Night watch
          </Switch>
          <Switch {...args} variant={variant} defaultChecked>
            Lamps lit
          </Switch>
        </div>
      ))}
    </div>
  ),
}

/** A tall candle in a brass candlestick. */
export const Taper: Story = {
  args: { variant: 'taper', children: 'Vigil' },
}

/** An iron lamp post with two lanterns. */
export const LampPost: Story = {
  args: { variant: 'lamppost', children: 'Street lamps' },
}

/** A lantern on a wall bracket. */
export const Lantern: Story = {
  args: { variant: 'lantern', children: 'Porch lantern' },
}

export const Disabled: Story = {
  render: (args) => (
    <div style={row}>
      <Switch {...args} disabled>
        Off
      </Switch>
      <Switch {...args} disabled defaultChecked>
        On
      </Switch>
    </div>
  ),
}

/** State owned by the parent: `checked` with `onCheckedChange`. */
export const Controlled: Story = {
  render: function Render(args) {
    const [lit, setLit] = useState(false)
    return (
      <div style={{ ...row, alignItems: 'center' }}>
        <Switch {...args} checked={lit} onCheckedChange={setLit}>
          Lamplight
        </Switch>
        <span style={{ color: 'var(--elven-color-text-muted)' }}>{lit ? 'The hall is lit' : 'The hall is dark'}</span>
      </div>
    )
  },
}

/** A list of settings, each taking effect at once. */
export const Settings: Story = {
  render: (args) => (
    <div style={column}>
      <Switch {...args}>Show hidden paths</Switch>
      <Switch {...args} defaultChecked>
        Light the way
      </Switch>
      <Switch {...args}>Hear the river</Switch>
    </div>
  ),
}
