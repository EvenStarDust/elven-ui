import { clsx } from 'clsx'
import { PaperFilter } from './PaperFilter'
import { SealArt, SealDefs } from './Seal'
import styles from './Card.module.css'

/**
 * The envelope around a sealed card: its back, the three folded panels of the
 * pocket, the flap and the two halves of the seal. Each piece is a sibling of
 * the card's sheet, so they can sit behind it (the back) or in front of it.
 * Every color comes from the theme.
 */
export function Envelope({ id }: { id: string }) {
  return (
    <>
      <svg className={styles.defs} aria-hidden="true" focusable="false">
        <PaperFilter id={`${id}-envelope`} kind="stained" />
        <SealDefs id={`${id}-seal`} />
      </svg>

      <div className={styles.back} aria-hidden="true" />
      <div className={clsx(styles.panel, styles.left)} aria-hidden="true" />
      <div className={clsx(styles.panel, styles.right)} aria-hidden="true" />
      <div className={styles.bottomFold} aria-hidden="true">
        <div className={clsx(styles.panel, styles.bottom)} />
      </div>
      <div className={styles.flapFold} aria-hidden="true">
        <div className={styles.flap} />
      </div>
      <div className={clsx(styles.seal, styles.sealLeft)} aria-hidden="true">
        <SealArt id={`${id}-seal`} />
      </div>
      <div className={clsx(styles.seal, styles.sealRight)} aria-hidden="true">
        <SealArt id={`${id}-seal`} />
      </div>
    </>
  )
}
