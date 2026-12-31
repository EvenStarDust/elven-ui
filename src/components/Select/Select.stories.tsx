import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Select, SelectGroup, SelectItem, SelectSeparator } from './Select'

const realms = (
  <>
    <SelectItem value="rivendell">Rivendell</SelectItem>
    <SelectItem value="lothlorien">Lothlórien</SelectItem>
    <SelectItem value="mirkwood">Mirkwood</SelectItem>
    <SelectItem value="grey-havens">The Grey Havens</SelectItem>
  </>
)

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    label: 'Realm',
    placeholder: 'Choose a realm',
    size: 'md',
    frame: 'line',
    children: realms,
    onValueChange: fn(),
    onOpenChange: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    frame: { control: 'inline-radio', options: ['line', 'box'] },
    disabled: { control: 'boolean' },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: '18rem', minBlockSize: '16rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--elven-space-6)' } as const

/** Open it: a linen banner drops from a wooden rod, and the chosen realm is marked with a red thread. */
export const Playground: Story = {}

export const WithValue: Story = {
  args: { defaultValue: 'lothlorien' },
}

/** The same two frames as Input: a ruled line, or a box. */
export const Frames: Story = {
  render: (args) => (
    <div style={column}>
      <Select {...args} frame="line" label="Ruled line" />
      <Select {...args} frame="box" label="Box" />
    </div>
  ),
}

/** Heights and text sizes match inputs and buttons of the same size. */
export const Sizes: Story = {
  render: (args) => (
    <div style={column}>
      <Select {...args} size="sm" label="Small" />
      <Select {...args} size="md" label="Medium" />
      <Select {...args} size="lg" label="Large" />
    </div>
  ),
}

/** Named groups, with a stitched seam between them. Tolkien's realms by the people who held them. */
export const Groups: Story = {
  args: {
    label: 'Dwelling',
    placeholder: 'Choose a dwelling',
    children: (
      <>
        <SelectGroup label="Elves">
          <SelectItem value="rivendell">Rivendell</SelectItem>
          <SelectItem value="lothlorien">Lothlórien</SelectItem>
          <SelectItem value="mirkwood">Mirkwood</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup label="Dwarves">
          <SelectItem value="erebor">Erebor</SelectItem>
          <SelectItem value="moria">Khazad-dûm</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup label="Men">
          <SelectItem value="minas-tirith">Minas Tirith</SelectItem>
          <SelectItem value="edoras">Edoras</SelectItem>
        </SelectGroup>
      </>
    ),
  },
}

/** More options than fit: the banner stops at the edge of the screen and scrolls, with arrows at either end. */
export const LongList: Story = {
  args: {
    label: 'Year of the Third Age',
    placeholder: 'Choose a year',
    children: Array.from({ length: 40 }, (_, index) => {
      const year = String(3001 + index)
      return (
        <SelectItem key={year} value={year}>
          {year}
        </SelectItem>
      )
    }),
  },
}

export const WithHint: Story = {
  args: { hint: 'Where the fellowship rests tonight.' },
}

export const Invalid: Story = {
  args: { error: 'Choose a realm to continue.' },
}

/** One option that cannot be chosen, and a field that cannot be used at all. */
export const Disabled: Story = {
  render: (args) => (
    <div style={column}>
      <Select {...args} label="One option closed">
        <SelectItem value="rivendell">Rivendell</SelectItem>
        <SelectItem value="moria" disabled>
          Khazad-dûm
        </SelectItem>
        <SelectItem value="lothlorien">Lothlórien</SelectItem>
      </Select>
      <Select {...args} label="Whole field" defaultValue="rivendell" disabled />
    </div>
  ),
}

/** Right to left: the value and the red thread start on the right, and the chevron sits on the left. */
export const RightToLeft: Story = {
  args: { label: 'Realm', defaultValue: 'lothlorien' },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
}

/** An option longer than the screen is wide wraps onto a second line. */
export const LongOption: Story = {
  args: {
    label: 'Lodging',
    placeholder: 'Choose a lodging',
    children: (
      <>
        <SelectItem value="prancing-pony">The Prancing Pony</SelectItem>
        <SelectItem value="last-homely-house">
          The Last Homely House East of the Sea, in the hidden valley of Imladris beneath the Misty Mountains
        </SelectItem>
      </>
    ),
  },
}

/** The parent holds the value. */
export const Controlled: Story = {
  render: function Controlled(args) {
    const [realm, setRealm] = useState('mirkwood')
    return (
      <div style={column}>
        <Select {...args} value={realm} onValueChange={setRealm} />
        <p style={{ margin: 0 }}>Chosen: {realm}</p>
      </div>
    )
  },
}
