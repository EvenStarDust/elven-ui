import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button'
import { Card } from './Card'

const frames = ['plain', 'twine', 'bow', 'gilt', 'layered', 'lace', 'seal', 'rubric', 'scorched', 'baroque', 'scroll'] as const

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    frame: 'plain',
    reveal: 'none',
  },
  argTypes: {
    frame: { control: 'select', options: frames },
    reveal: { control: 'inline-radio', options: ['none', 'envelope'] },
  },
  decorators: [
    // Cards are narrow by default; a story can ask for more room with `parameters.width`.
    (Story, { parameters }) => (
      <div
        style={{
          maxInlineSize: parameters.width ?? '22rem',
          paddingBlock: 'var(--elven-space-6)',
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

const title = {
  margin: '0 0 var(--elven-space-2)',
  fontFamily: 'var(--elven-font-display)',
  fontSize: 'var(--elven-font-size-2xl)',
  fontWeight: 600,
  lineHeight: 'var(--elven-line-height-tight)',
} as const

const body = { margin: 0, color: 'var(--elven-color-text-muted)' } as const

function Letter() {
  return (
    <>
      <h3 style={title}>Rivendell</h3>
      <p style={body}>The Last Homely House east of the Sea, where the Council of Elrond met.</p>
    </>
  )
}

export const Playground: Story = {
  args: { children: <Letter /> },
}

/**
 * Hover the card, or press Tab to focus it: the seal cracks, the flap opens
 * and the envelope falls away. On touch screens the card is simply open.
 */
export const Envelope: Story = {
  args: { reveal: 'envelope', children: <Letter /> },
}

/** Anything inside a sealed card can be focused too, and opens it. */
export const EnvelopeWithAction: Story = {
  args: {
    reveal: 'envelope',
    children: (
      <>
        <Letter />
        <div style={{ marginBlockStart: 'var(--elven-space-4)' }}>
          <Button size="sm">Read the account</Button>
        </div>
      </>
    ),
  },
}

/** Sealed cards keep their place in a grid: the envelope falls away inside the card's own space. */
export const EnvelopeGrid: Story = {
  parameters: { width: '48rem' },
  render: () => (
    <div
      style={{
        display: 'grid',
        gap: 'var(--elven-space-6)',
        gridTemplateColumns: 'repeat(auto-fit, minmax(13rem, 1fr))',
      }}
    >
      {['Rivendell', 'Lothlórien', 'Mirkwood'].map((realm) => (
        <Card key={realm} reveal="envelope" aria-label={`Letter from ${realm}`}>
          <h3 style={title}>{realm}</h3>
          <p style={body}>Word has come from the elves of {realm}.</p>
        </Card>
      ))}
    </div>
  ),
}

const papers = [
  {
    frame: 'twine',
    realm: 'Rivendell',
    line: 'The Last Homely House east of the Sea.',
  },
  {
    frame: 'bow',
    realm: 'Lothlórien',
    line: 'Where the mallorn trees bear golden leaves.',
  },
  {
    frame: 'gilt',
    realm: 'The Council',
    line: 'Elves, Men, Dwarves and Hobbits gathered in the house of Elrond.',
  },
  {
    frame: 'layered',
    realm: 'Bag End',
    line: 'In a hole in the ground there lived a hobbit.',
  },
  {
    frame: 'lace',
    realm: 'An invitation',
    line: 'To the long-expected party, on the twenty-second of September.',
  },
  {
    frame: 'seal',
    realm: 'Minas Tirith',
    line: 'The white city, seven levels high, on the knees of Mindolluin.',
  },
  {
    frame: 'rubric',
    realm: 'A letter',
    line: 'Written in red ink, by candlelight, in the high hall of Imladris.',
  },
  {
    frame: 'scorched',
    realm: 'Mordor',
    line: 'Where the shadows lie. The edges were held too near the fire.',
  },
  {
    frame: 'baroque',
    realm: "The King's Writ",
    line: 'By order of the King of Gondor and Arnor.',
  },
  {
    frame: 'scroll',
    realm: 'The Red Book',
    line: "There and back again, a hobbit's tale.",
  },
] as const

/**
 * The paper frames. They look the same in every theme, since old paper is
 * old paper; only the seals, ink and gilt follow the theme's tokens.
 */
export const Frames: Story = {
  parameters: { width: '64rem' },
  render: () => (
    <div
      style={{
        display: 'grid',
        gap: 'var(--elven-space-8) var(--elven-space-6)',
        gridTemplateColumns: 'repeat(auto-fill, minmax(15rem, 1fr))',
        paddingBlock: 'var(--elven-space-6)',
      }}
    >
      {papers.map(({ frame, realm, line }) => (
        <Card key={frame} frame={frame} style={{ minBlockSize: '20rem' }}>
          <h3 style={title}>{realm}</h3>
          <p style={body}>{line}</p>
        </Card>
      ))}
    </div>
  ),
}
