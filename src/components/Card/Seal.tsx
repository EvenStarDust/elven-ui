import styles from './Seal.module.css'

export type SealMotif = 'star' | 'rose' | 'sprig'

/** A wavy circle: the rim of wax that spread out under the seal. */
function waxRim(cx: number, cy: number, r: number): string {
  const steps = 96
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const rr =
      r + 2.6 * Math.sin(6 * t + 1.1) + 1.7 * Math.sin(11 * t + 2.3) + 1.1 * Math.sin(17 * t + 0.4) + 0.9 * Math.sin(3 * t + 4)
    d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(t)).toFixed(2)},${(cy + rr * Math.sin(t)).toFixed(2)}`
  }
  return `${d}Z`
}

/** The Evenstar: eight points, the four upright ones longer. */
function evenstar(cx: number, cy: number, outer: number, inner: number): string {
  let d = ''
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8 - Math.PI / 2
    const r = i % 2 ? inner : i % 4 ? outer * 0.72 : outer
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`
  }
  return `${d}Z`
}

// The same for every seal, so they are worked out once.
const RIM = waxRim(45, 45, 34)
const STAR = evenstar(45, 45, 15, 4.2)

/** The pressed design, in heights: lighter greys stand higher out of the wax. */
function Motif({ motif, fine }: { motif: SealMotif; fine: string }) {
  if (motif === 'rose') {
    return (
      <g filter={fine}>
        <g fill="#d4d4d4">
          <circle cx="45" cy="41" r="6" />
          <circle cx="38" cy="38" r="5" />
          <circle cx="52" cy="38" r="5" />
          <circle cx="40" cy="46" r="5" />
          <circle cx="50" cy="46" r="5" />
          <ellipse cx="39" cy="57" rx="5" ry="2.2" transform="rotate(30 39 57)" />
          <ellipse cx="51" cy="55" rx="5" ry="2.2" transform="rotate(-30 51 55)" />
        </g>
        <path d="M45 47C44 54 46 58 45 64" stroke="#c6c6c6" strokeWidth="2" fill="none" />
        <path d="M41 41Q45 36 49 41Q45 45 41 41" stroke="#9a9a9a" strokeWidth="0.9" fill="none" />
      </g>
    )
  }
  if (motif === 'sprig') {
    return (
      <g filter={fine}>
        <g stroke="#d4d4d4" strokeWidth="1.8" fill="none" strokeLinecap="round">
          <path d="M45 64V30M45 52C39 48 36 44 35 38M45 52C51 48 54 44 55 38M45 44C41 41 40 37 40 33M45 44C49 41 50 37 50 33" />
        </g>
        <g fill="#d8d8d8">
          <ellipse cx="35" cy="37" rx="2.4" ry="4" />
          <ellipse cx="55" cy="37" rx="2.4" ry="4" />
          <ellipse cx="40" cy="32" rx="2" ry="3.4" />
          <ellipse cx="50" cy="32" rx="2" ry="3.4" />
          <ellipse cx="45" cy="28" rx="2.2" ry="3.6" />
        </g>
      </g>
    )
  }
  return (
    <>
      <path d={STAR} fill="#d6d6d6" filter={fine} />
      <circle cx="45" cy="45" r="2.4" fill="#ececec" filter={fine} />
    </>
  )
}

/**
 * The filters a seal is lit with. The seal is drawn as a height map (white
 * is high, black is low) and these turn it into light and shade, then tint
 * it with the wax color, so it gets real highlights and shadows: a raised
 * rim, the pressed hollow and the embossed design (see docs/adr/0009).
 */
export function SealDefs({ id }: { id: string }) {
  return (
    <>
      <filter id={`${id}-wax`} filterUnits="userSpaceOnUse" x="0" y="0" width="90" height="90">
        <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="height" />
        <feGaussianBlur in="height" stdDeviation="0.5" result="smooth" />
        <feDiffuseLighting in="smooth" surfaceScale="6" diffuseConstant="1.2" lightingColor="white" result="shade">
          <feDistantLight azimuth="225" elevation="40" />
        </feDiffuseLighting>
        <feSpecularLighting
          in="smooth"
          surfaceScale="6"
          specularConstant="0.9"
          specularExponent="30"
          className={styles.gleam}
          result="gleam"
        >
          <feDistantLight azimuth="225" elevation="50" />
        </feSpecularLighting>
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" result="mottle" />
        <feColorMatrix in="mottle" type="matrix" values=".5 0 0 0 .6  .5 0 0 0 .6  .5 0 0 0 .6  0 0 0 0 1" result="mottleGrey" />
        <feFlood className={styles.wax} result="waxColor" />
        <feBlend in="mottleGrey" in2="waxColor" mode="multiply" result="wax" />
        <feBlend in="shade" in2="wax" mode="multiply" result="shaded" />
        <feComposite in="shaded" in2="gleam" operator="arithmetic" k2="1" k3="0.75" />
      </filter>
      <filter id={`${id}-soft`}>
        <feGaussianBlur stdDeviation="2.3" />
      </filter>
      <filter id={`${id}-blur`}>
        <feGaussianBlur stdDeviation="0.8" />
      </filter>
      <filter id={`${id}-fine`}>
        <feGaussianBlur stdDeviation="0.4" />
      </filter>
      <clipPath id={`${id}-rim`}>
        <path d={RIM} />
      </clipPath>
    </>
  )
}

/** A wax seal, lit by the filters of `SealDefs` with the same id. The greys are heights, not colors. */
export function SealArt({ id, motif = 'star' }: { id: string; motif?: SealMotif }) {
  return (
    <svg viewBox="0 0 90 90" className={styles.seal}>
      <g clipPath={`url(#${id}-rim)`}>
        <g filter={`url(#${id}-wax)`}>
          <rect width="90" height="90" fill="#000" />
          <path d={RIM} fill="#fff" filter={`url(#${id}-soft)`} />
          <circle cx="76" cy="58" r="4" fill="#ddd" filter={`url(#${id}-blur)`} />
          <circle cx="45" cy="45" r="24.5" fill="none" stroke="#fff" strokeWidth="2.6" filter={`url(#${id}-blur)`} />
          <circle cx="45" cy="45" r="22" fill="#6e6e6e" filter={`url(#${id}-blur)`} />
          <circle cx="45" cy="45" r="19.5" fill="none" stroke="#9a9a9a" strokeWidth="0.8" filter={`url(#${id}-fine)`} />
          <Motif motif={motif} fine={`url(#${id}-fine)`} />
        </g>
      </g>
    </svg>
  )
}
