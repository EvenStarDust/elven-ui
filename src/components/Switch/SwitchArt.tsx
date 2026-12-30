import styles from './Switch.module.css'

/*
 * The drawings behind each look of the switch. Colors come from CSS classes in
 * Switch.module.css, never from attributes, so themes and forced colors can
 * change them. Every drawing is decoration: the button carries the state.
 */

/**
 * Gradients for the flame. Drawn once per switch and shared by every flame in
 * it, so a lamp post with two lanterns defines them only once.
 */
export function FlameDefs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-outer`} cx="50%" cy="78%" r="62%">
        <stop offset="0" className={styles.stopLight} />
        <stop offset="0.55" className={styles.stopFlame} />
        <stop offset="1" className={styles.stopRim} />
      </radialGradient>
      <radialGradient id={`${id}-heart`} cx="50%" cy="70%" r="55%">
        <stop offset="0" className={styles.stopCore} />
        <stop offset="1" className={styles.stopCore} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-root`}>
        <stop offset="0" className={styles.stopRoot} stopOpacity="0.9" />
        <stop offset="1" className={styles.stopRoot} stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}

/**
 * A candle flame drawn in an 18 × 26 box with its root at (9, 21): a red-rimmed
 * outer flame, a pale heart, a blue root and the wick inside. It grows when the
 * switch is turned on, then sways and breathes.
 */
export function Flame({ id, x, y, scale = 1 }: { id: string; x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x - 9 * scale} ${y - 21 * scale}) scale(${scale})`}>
      <g className={styles.flame}>
        <g className={styles.sway}>
          <g className={styles.breathe}>
            <path
              className={styles.flameOuter}
              fill={`url(#${id}-outer)`}
              d="M9 1.2C10.2 5.5 13.6 9.5 13.2 14.8C12.9 18.4 11.2 20.6 9 20.6C6.8 20.6 5.1 18.4 4.8 14.8C4.5 10.6 7.6 6.8 9 1.2Z"
            />
            <path
              className={styles.flameHeart}
              fill={`url(#${id}-heart)`}
              d="M9 8.4C9.9 11 11.4 13.2 11.1 16C10.9 18 10.1 19.2 9 19.2C7.9 19.2 7.1 18 6.9 16C6.7 13.4 8.2 11.2 9 8.4Z"
            />
            <ellipse className={styles.flameRoot} fill={`url(#${id}-root)`} cx="9" cy="19.4" rx="2.6" ry="1.5" />
            <path className={styles.flameWick} d="M9 20.4q.1-1.4.7-2.3" />
          </g>
        </g>
      </g>
    </g>
  )
}

/** The charred wick, seen when the flame is out, and the smoke that rises from it once. */
function Wick({ x, y }: { x: number; y: number }) {
  return (
    <>
      <path className={styles.wick} d={`M${x} ${y}q.2-2.6 1.1-3.8`} />
      <path className={styles.smoke} d={`M${x + 1} ${y - 5}c-2-4 3-6 0-10c-2-3 2-5 1-8`} />
    </>
  )
}

/** The `flame` look: a gilt track that fills with warm light, with a flame for its thumb. */
export function TrackArt({ id }: { id: string }) {
  return (
    <span className={styles.track} aria-hidden="true">
      <span className={styles.fill} />
      <span className={styles.thumb}>
        <svg className={styles.thumbArt} viewBox="0 0 18 26" focusable="false">
          <FlameDefs id={id} />
          <Wick x={9} y={22.5} />
          <Flame id={id} x={9} y={21} />
        </svg>
      </span>
    </span>
  )
}

/** The `taper` look: a tall, dripping candle in a brass candlestick. */
export function TaperArt({ id }: { id: string }) {
  return (
    <svg className={styles.art} data-art="taper" viewBox="0 0 30 64" aria-hidden="true" focusable="false">
      <FlameDefs id={id} />
      <path
        className={styles.brass}
        d="M7 61h16q-1-3-5-4q-1-4-.6-9h1.6q1.6-1.6 0-3.2h-8q-1.6 1.6 0 3.2h1.6q.4 5-.6 9q-4 1-5 4Z"
      />
      <path className={styles.wax} d="M11 44.8L12.2 20q.2-1.4 1.6-1.6q1.4.6 2.4-.1q1 .5 1.6 1.4L19 44.8Z" />
      <path className={styles.wax} d="M17.6 19.8q.8 5 .2 8.2q-.2 1.6-1 .8q-.4-2-.4-4" />
      <Wick x={15} y={18.6} />
      <Flame id={id} x={15.6} y={17.4} scale={0.78} />
    </svg>
  )
}

/** A glass lantern in a 12-wide box: cap, glass, base. Its flame is drawn by the caller. */
function Lantern({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className={styles.ironFill} d="M-5-1L5-1L6.5-4L-6.5-4Z" />
      <path className={styles.iron} d="M-4-5L0-9L4-5" />
      <circle className={styles.ironFill} cx="0" cy="-10" r="1" />
      <path className={styles.glass} d="M-5.5-1L-4.5 13L4.5 13L5.5-1Z" />
      <path className={styles.ironFill} d="M-4.5 13L4.5 13L3 16L-3 16Z" />
      <path className={styles.iron} d="M0 16v2.4" />
    </g>
  )
}

/** The `lamppost` look: an iron lamp post with two scrolled arms, each holding a lantern. */
export function LampPostArt({ id }: { id: string }) {
  return (
    <svg className={styles.art} data-art="lamppost" viewBox="0 0 64 70" aria-hidden="true" focusable="false">
      <FlameDefs id={id} />
      <path className={styles.ironHeavy} d="M32 68V30" />
      <path className={styles.iron} d="M27 68h10M28 64h8M29 40h6M30 30h4" />
      <path className={styles.iron} d="M32 30C26 30 22 34 17 32C12 30 12 24 16 23C19 22 20 26 17 27" />
      <path className={styles.iron} d="M32 30C38 30 42 34 47 32C52 30 52 24 48 23C45 22 44 26 47 27" />
      <path className={styles.ironFill} d="M32 30C32 26 30 24 32 20C34 24 32 26 32 30" />
      <circle className={styles.ironFill} cx="32" cy="18" r="1.4" />
      <path className={styles.iron} d="M14 23V16M50 23V16" />
      <Lantern x={14} y={6} />
      <Lantern x={50} y={6} />
      <Flame id={id} x={14} y={15.8} scale={0.42} />
      <Flame id={id} x={50} y={15.8} scale={0.42} />
    </svg>
  )
}

/** The `lantern` look: a single lantern on a scrolled iron wall bracket. */
export function LanternArt({ id }: { id: string }) {
  return (
    <svg className={styles.art} data-art="lantern" viewBox="0 0 46 52" aria-hidden="true" focusable="false">
      <FlameDefs id={id} />
      <rect className={styles.ironFill} x="2" y="14" width="5" height="20" rx="1" />
      <path className={styles.iron} d="M7 24H24C30 24 32 18 28 16C25 15 24 19 27 19" />
      <path className={styles.iron} d="M7 30C14 30 16 26 20 25" />
      <path className={styles.iron} d="M24 24V18" />
      <Lantern x={24} y={12} scale={1.25} />
      <Flame id={id} x={24} y={24.4} scale={0.52} />
    </svg>
  )
}
