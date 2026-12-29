'use client'

import { forwardRef, useId, type ComponentPropsWithoutRef, type CSSProperties } from 'react'
import { clsx } from 'clsx'
import { CardFrameArt, type CardFrame } from './CardFrame'
import { Envelope } from './Envelope'
import styles from './Card.module.css'

export type { CardFrame }
export type CardReveal = 'none' | 'envelope'

export interface CardProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * The paper the card is made of. `plain` is a simple themed sheet. The
   * others are old paper, the same in every theme: `twine` tied with twine
   * and a green seal, `bow` torn kraft with a twine bow, `gilt` a fine gilt
   * rule, `layered` sheets taped and clipped together, `lace` a pierced
   * doily, `seal` sealed over its top edge, `rubric` red flourished corners,
   * `scorched` browned and torn edges, `baroque` gilded scroll ornaments and
   * `scroll` a rolled scroll. Each keeps room in its padding for its
   * ornaments, and text on paper uses the vellum ink color.
   * @default 'plain'
   */
  frame?: CardFrame
  /**
   * How the card first appears. `envelope` keeps it inside an old envelope
   * closed with a wax seal; on hover or keyboard focus the seal cracks, the
   * flap opens and the envelope falls away. The content is always in the
   * page and read out as usual: the envelope is decoration only, and it is
   * left out on touch screens and in forced-colors mode.
   * @default 'none'
   */
  reveal?: CardReveal
}

/**
 * A sheet that groups related content, plain or made of old paper. With
 * `reveal="envelope"` it arrives sealed in an envelope that opens when the
 * card is hovered or focused.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { frame = 'plain', reveal = 'none', className, style, tabIndex, children, ...rest },
  ref,
) {
  // useId returns characters like ":" that are not safe inside url(#…) references.
  const id = `elven-card${useId().replace(/[^\w-]/g, '')}`
  const sealed = reveal === 'envelope'
  const framed = frame !== 'plain'

  // The paper filters live in the card's own SVG; the CSS reaches them through these properties.
  const filters: Record<string, string> = {}
  if (sealed) filters['--_envelope-paper'] = `url(#${id}-envelope)`
  if (framed) {
    filters['--_paper'] = `url(#${id}-paper)`
    filters['--_paper-extra'] = `url(#${id}-paper-extra)`
  }

  return (
    <div
      ref={ref}
      data-frame={frame}
      data-reveal={reveal}
      className={clsx(styles.card, className)}
      // A sealed card has to open for keyboard users too, so it takes focus.
      tabIndex={sealed ? (tabIndex ?? 0) : tabIndex}
      style={sealed || framed ? ({ ...filters, ...style } as CSSProperties) : style}
      {...rest}
    >
      {sealed && <Envelope id={id} />}
      <div className={styles.sheet}>
        {framed && <CardFrameArt id={id} frame={frame} />}
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  )
})

Card.displayName = 'Card'
