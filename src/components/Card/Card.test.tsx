import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Card } from './Card'

const content = (
  <>
    <h3>Rivendell</h3>
    <p>The Last Homely House east of the Sea.</p>
  </>
)

describe('Card', () => {
  it('renders its content', () => {
    render(<Card>{content}</Card>)
    expect(screen.getByRole('heading', { name: 'Rivendell' })).toBeInTheDocument()
    expect(screen.getByText('The Last Homely House east of the Sea.')).toBeInTheDocument()
  })

  it('is a plain sheet with no envelope by default', () => {
    const { container } = render(<Card>{content}</Card>)
    expect(container.firstElementChild).toHaveAttribute('data-frame', 'plain')
    expect(container.firstElementChild).toHaveAttribute('data-reveal', 'none')
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(0)
  })

  it('exposes the envelope reveal and hides the envelope from assistive technology', () => {
    const { container } = render(<Card reveal="envelope">{content}</Card>)
    const card = container.firstElementChild
    expect(card).toHaveAttribute('data-reveal', 'envelope')
    // The content stays readable: the envelope's pieces are all decoration.
    const decoration = container.querySelectorAll(':scope > div > [aria-hidden="true"]')
    expect(decoration.length).toBeGreaterThan(0)
    decoration.forEach((piece) => expect(piece).not.toContainElement(screen.getByText('Rivendell')))
    expect(screen.getByRole('heading', { name: 'Rivendell' })).toBeVisible()
  })

  it.each(['twine', 'bow', 'gilt', 'layered', 'lace', 'seal', 'rubric', 'scorched', 'baroque', 'scroll'] as const)(
    'exposes the %s frame and keeps its art away from assistive technology',
    (frame) => {
      const { container } = render(<Card frame={frame}>{content}</Card>)
      const card = container.firstElementChild as HTMLElement
      expect(card).toHaveAttribute('data-frame', frame)
      expect(card.style.getPropertyValue('--_paper')).toMatch(/^url\(#elven-card.*-paper\)$/)
      const art = card.querySelector('[aria-hidden="true"]')
      expect(art).not.toBeNull()
      expect(art).not.toContainElement(screen.getByText('Rivendell'))
      expect(screen.getByRole('heading', { name: 'Rivendell' })).toBeVisible()
    },
  )

  it('can be framed and sealed at once', () => {
    const { container } = render(
      <Card frame="gilt" reveal="envelope">
        {content}
      </Card>,
    )
    const card = container.firstElementChild as HTMLElement
    expect(card.style.getPropertyValue('--_paper')).not.toBe('')
    expect(card.style.getPropertyValue('--_envelope-paper')).not.toBe('')
  })

  it.each(['twine', 'seal', 'rubric'] as const)('keeps its ids unique when a %s card is also sealed', (frame) => {
    const { container } = render(
      <Card frame={frame} reveal="envelope">
        {content}
      </Card>,
    )
    const ids = [...container.querySelectorAll('[id]')].map((element) => element.id)
    expect(ids.length).toBeGreaterThan(0)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('gives each sealed card its own filters', () => {
    const { container } = render(
      <>
        <Card reveal="envelope">One</Card>
        <Card reveal="envelope">Two</Card>
      </>,
    )
    const ids = [...container.querySelectorAll('filter')].map((filter) => filter.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('stays out of the tab order when it has no envelope', async () => {
    render(
      <>
        <Card>{content}</Card>
        <button type="button">After</button>
      </>,
    )
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus()
  })

  it('takes focus when sealed, so keyboard users can open it', async () => {
    const { container } = render(<Card reveal="envelope">{content}</Card>)
    await userEvent.tab()
    expect(container.firstElementChild).toHaveFocus()
  })

  it('lets a sealed card be taken out of the tab order', async () => {
    render(
      <>
        <Card reveal="envelope" tabIndex={-1}>
          {content}
        </Card>
        <button type="button">After</button>
      </>,
    )
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus()
  })

  it('forwards its ref to the root div', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Card ref={ref}>{content}</Card>)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toContainElement(screen.getByText('Rivendell'))
  })

  it('merges className and style and passes native props through', () => {
    render(
      <Card reveal="envelope" className="custom" style={{ maxInlineSize: '20rem' }} aria-label="Letter" data-testid="card">
        {content}
      </Card>,
    )
    const card = screen.getByTestId('card')
    expect(card).toHaveClass('custom')
    expect(card).toHaveAttribute('aria-label', 'Letter')
    expect(card.style.maxInlineSize).toBe('20rem')
    expect(card.style.getPropertyValue('--_envelope-paper')).toMatch(/^url\(#elven-card.*-envelope\)$/)
  })
})
