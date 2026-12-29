import { clsx } from 'clsx'
import { PaperFilter, type PaperKind } from './PaperFilter'
import { SealArt, SealDefs, type SealMotif } from './Seal'
import styles from './CardFrame.module.css'

export type CardFrame =
  'plain' | 'twine' | 'bow' | 'gilt' | 'layered' | 'lace' | 'seal' | 'rubric' | 'scorched' | 'baroque' | 'scroll'

/** The paper each frame is made of, a second paper for its extra pieces, and its seal if it has one. */
const FRAMES: Record<Exclude<CardFrame, 'plain'>, { paper: PaperKind; extra?: PaperKind; seal?: SealMotif }> = {
  twine: { paper: 'deckled', seal: 'sprig' },
  bow: { paper: 'torn' },
  gilt: { paper: 'fine' },
  layered: { paper: 'deckled' },
  lace: { paper: 'fine' },
  seal: { paper: 'fine', seal: 'rose' },
  rubric: { paper: 'stained', seal: 'rose' },
  scorched: { paper: 'torn', extra: 'bleed' },
  baroque: { paper: 'stained' },
  scroll: { paper: 'torn', extra: 'deckled' },
}

/** A twine bow tied through a brass eyelet. */
function Bow() {
  const loops =
    'M60 26C42 6 14 2 10 16C6 30 38 32 60 26C82 20 114 26 112 12C108-4 78 8 60 26M60 26C50 44 38 58 26 72M60 26C72 42 88 52 106 60'
  return (
    <svg viewBox="0 0 120 76" className={styles.bow}>
      <path d={loops} className={styles.twineCore} />
      <path d={loops} className={styles.twineStrand} />
      <path d={loops} className={styles.twineSheen} />
      <circle cx="60" cy="26" r="6.5" className={styles.eyelet} />
      <circle cx="60" cy="26" r="4" className={styles.eyeletHole} />
    </svg>
  )
}

/** A brass paper clip over the top edge. */
function Clip() {
  return (
    <svg viewBox="0 0 18 72" className={styles.clip}>
      <path d="M3 8C3 2 15 2 15 8V62C15 70 3 70 3 62V14C3 10 11 10 11 14V56" />
    </svg>
  )
}

/** A sprig of leaves, drawn in the icon set's line style. */
function Sprig() {
  return (
    <svg viewBox="0 0 40 120" className={styles.sprig}>
      <path d="M8 118C24 80 28 50 24 6" className={styles.stem} />
      <g className={styles.leaves}>
        <ellipse cx="14" cy="94" rx="9" ry="3" transform="rotate(-50 14 94)" />
        <ellipse cx="30" cy="84" rx="10" ry="3" transform="rotate(-20 30 84)" />
        <ellipse cx="18" cy="62" rx="9" ry="2.8" transform="rotate(-70 18 62)" />
        <ellipse cx="33" cy="50" rx="10" ry="3" transform="rotate(-25 33 50)" />
        <ellipse cx="21" cy="28" rx="8" ry="2.6" transform="rotate(-75 21 28)" />
        <ellipse cx="31" cy="18" rx="8" ry="2.6" transform="rotate(-30 31 18)" />
      </g>
    </svg>
  )
}

/** A rubric flourish for the top left corner; the other corners mirror it. */
function Flourish({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" className={clsx(styles.flourish, className)}>
      <path d="M2 46V8Q2 2 8 2H46M9 9C22 9 26 16 21 22C17 27 11 24 13 19C14 16 18 16 18 19M9 9C9 22 16 26 22 21M28 7C31 10 35 10 38 7C41 4 45 6 46 8M7 28C10 31 10 35 7 38C4 41 6 45 8 46" />
    </svg>
  )
}

/** Engraved scrollwork for the top left corner of the scroll; the other corners mirror it. */
function Scrollwork({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 84 104" className={clsx(styles.scrollwork, className)}>
      <path d="M2 48C2 18 16 8 32 12C46 16 42 34 30 32C22 30 24 20 30 22M32 12C42 0 62 0 72 8C80 14 76 24 68 22M2 48C-4 62 0 74 10 78M52 4C54-4 62-8 68-6M16 30C22 38 22 46 16 52" />
    </svg>
  )
}

/** Half of the gilded scroll over the top edge; the other half mirrors it. */
const BAROQUE_HALF =
  'M120 34C104 34 96 14 78 18C64 21 66 36 77 34C84 33 83 25 77 26M78 18C60 9 42 24 22 19C10 16 6 27 14 30C20 32 22 24 16 24M100 26C94 18 86 10 74 10M22 19C14 22 8 30 4 36M60 22C58 30 50 34 44 32'

/** A gilded scroll ornament, drawn as heights and lit like metal. */
function Baroque({ id, className, flip = false }: { id: string; className: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 240 44" className={clsx(styles.baroque, className)}>
      <g filter={`url(#${id}-gold)`}>
        {/* Flipped inside the filter, not by transforming the whole drawing, so the light still falls from the top left. */}
        <g transform={flip ? 'translate(0 44) scale(1 -1)' : undefined}>
          <g className={styles.goldStroke} filter={`url(#${id}-gold-blur)`}>
            <path d={BAROQUE_HALF} />
            <path d={BAROQUE_HALF} transform="translate(240 0) scale(-1 1)" />
            <path d="M120 10C116 4 108 2 104 8M120 10C124 4 132 2 136 8" />
          </g>
          <path d="M120 6C113 13 113 25 120 34C127 25 127 13 120 6Z" fill="#fff" filter={`url(#${id}-gold-blur)`} />
        </g>
      </g>
    </svg>
  )
}

/** The filters for metal: a height map turned into light, shade and a gleam, tinted with the theme's gilt. */
function GoldDefs({ id }: { id: string }) {
  return (
    <>
      <filter id={`${id}-gold`} x="-5%" y="-20%" width="110%" height="140%">
        <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="height" />
        <feGaussianBlur in="height" stdDeviation="0.5" result="smooth" />
        <feDiffuseLighting in="smooth" surfaceScale="4" diffuseConstant="1.25" lightingColor="white" result="shade">
          <feDistantLight azimuth="225" elevation="38" />
        </feDiffuseLighting>
        <feSpecularLighting
          in="smooth"
          surfaceScale="4"
          specularConstant="1.1"
          specularExponent="22"
          className={styles.goldGleam}
          result="gleam"
        >
          <feDistantLight azimuth="225" elevation="48" />
        </feSpecularLighting>
        <feFlood className={styles.gold} result="metal" />
        <feBlend in="shade" in2="metal" mode="multiply" result="shaded" />
        <feComposite in="shaded" in2="gleam" operator="arithmetic" k2="1" k3="0.9" result="lit" />
        <feComposite in="lit" in2="height" operator="in" />
      </filter>
      <filter id={`${id}-gold-blur`}>
        <feGaussianBlur stdDeviation="0.5" />
      </filter>
    </>
  )
}

/**
 * The paper and ornaments of a framed card. Everything here is decoration:
 * it is hidden from assistive technology and never takes the pointer. The
 * paper filters are given to the CSS through --_paper and --_paper-extra.
 */
export function CardFrameArt({ id, frame }: { id: string; frame: Exclude<CardFrame, 'plain'> }) {
  const { paper, extra, seal } = FRAMES[frame]

  return (
    <div className={styles.art} aria-hidden="true">
      <svg className={styles.defs} focusable="false">
        <PaperFilter id={`${id}-paper`} kind={paper} />
        {extra && <PaperFilter id={`${id}-paper-extra`} kind={extra} />}
        {/* Its own ids: a sealed card in an envelope also has the envelope's seal. */}
        {seal && <SealDefs id={`${id}-frame-seal`} />}
        {frame === 'baroque' && <GoldDefs id={id} />}
      </svg>

      {frame === 'layered' && (
        <>
          <div className={clsx(styles.under, styles.underFar)} />
          <div className={clsx(styles.under, styles.underNear)} />
        </>
      )}
      {frame === 'scorched' && <div className={styles.bleed} />}
      {frame === 'lace' && (
        <>
          <div className={styles.lace} />
          <div className={styles.eyelets} />
        </>
      )}

      <div className={styles.paper} />

      {frame === 'twine' && (
        <>
          <div className={styles.twine} />
          <Sprig />
        </>
      )}
      {frame === 'bow' && <Bow />}
      {frame === 'gilt' && (
        <>
          <div className={styles.gilt} />
          <div className={clsx(styles.gilt, styles.giltInner)} />
        </>
      )}
      {frame === 'layered' && (
        <>
          <div className={styles.tape} />
          <Clip />
        </>
      )}
      {frame === 'rubric' && (
        <>
          {(['topStart', 'topEnd', 'bottomStart', 'bottomEnd'] as const).map((corner) => (
            <Flourish key={corner} className={styles[corner]} />
          ))}
          <div className={styles.rubricLines} />
        </>
      )}
      {frame === 'baroque' && (
        <>
          <Baroque id={id} className={styles.baroqueTop} />
          <Baroque id={id} className={styles.baroqueBottom} flip />
        </>
      )}
      {frame === 'scroll' && (
        <>
          {(['topStart', 'topEnd', 'bottomStart', 'bottomEnd'] as const).map((corner) => (
            <Scrollwork key={corner} className={styles[corner]} />
          ))}
          <div className={clsx(styles.roll, styles.rollTop)} />
          <div className={clsx(styles.roll, styles.rollBottom)} />
        </>
      )}
      {seal && (
        <div className={styles.seal}>
          <SealArt id={`${id}-frame-seal`} motif={seal} />
        </div>
      )}
    </div>
  )
}
