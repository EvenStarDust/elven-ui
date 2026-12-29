import { Fragment } from 'react'
import styles from './Seal.module.css'

export type PaperKind = 'fine' | 'stained' | 'deckled' | 'torn' | 'bleed'

interface Recipe {
  /** Each tear displaces the edge: [noise frequency, distance]. Coarse tears first, then fine fraying. */
  tears: [number, number][]
  /** How deep the fibres are pressed; 0 leaves the paper smooth (for the bleed, which is only a blurred stain). */
  relief: number
  /** Fine tooth of the paper's surface. */
  tooth: number
  stains?: boolean
  blur?: number
}

const RECIPES: Record<PaperKind, Recipe> = {
  fine: { tears: [[0.9, 2]], relief: 1.4, tooth: 0.9 },
  stained: { tears: [[0.9, 2]], relief: 1.6, tooth: 0.7, stains: true },
  deckled: {
    tears: [
      [0.045, 9],
      [0.7, 4],
    ],
    relief: 1.4,
    tooth: 1,
  },
  torn: {
    tears: [
      [0.028, 18],
      [0.9, 5],
    ],
    relief: 2.2,
    tooth: 1.4,
  },
  bleed: { tears: [[0.03, 22]], relief: 0, tooth: 0, blur: 2.5 },
}

/**
 * Turns a flat element into paper: torn or deckled edges, fibres and tooth
 * lit from the top left, and old stains. It is applied to HTML elements, so
 * it works in their own pixels and never stretches with the card's size.
 */
export function PaperFilter({ id, kind }: { id: string; kind: PaperKind }) {
  const recipe = RECIPES[kind]
  const margin = kind === 'fine' || kind === 'stained' ? 3 : kind === 'deckled' ? 6 : 10
  const last = `tear${recipe.tears.length - 1}`

  return (
    <filter id={id} x={`-${margin}%`} y={`-${margin}%`} width={`${100 + 2 * margin}%`} height={`${100 + 2 * margin}%`}>
      {recipe.tears.map(([frequency, scale], i) => (
        <Fragment key={i}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency={frequency}
            numOctaves={i ? 2 : 3}
            seed={7 + i * 6}
            result={`noise${i}`}
          />
          <feDisplacementMap
            in={i ? `tear${i - 1}` : 'SourceGraphic'}
            in2={`noise${i}`}
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
            result={`tear${i}`}
          />
        </Fragment>
      ))}
      {recipe.blur ? (
        <feGaussianBlur in={last} stdDeviation={recipe.blur} />
      ) : (
        <>
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="5" seed="9" result="fibres" />
          <feDiffuseLighting
            in="fibres"
            surfaceScale={recipe.relief}
            diffuseConstant="1.05"
            lightingColor="white"
            result="relief"
          >
            <feDistantLight azimuth="235" elevation="58" />
          </feDiffuseLighting>
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="2" result="toothNoise" />
          <feDiffuseLighting
            in="toothNoise"
            surfaceScale={recipe.tooth}
            diffuseConstant="1.1"
            lightingColor="white"
            result="tooth"
          >
            <feDistantLight azimuth="235" elevation="62" />
          </feDiffuseLighting>
          <feBlend in="relief" in2={last} mode="multiply" result="pressed" />
          <feBlend in="tooth" in2="pressed" mode="multiply" result="paper" />
          {recipe.stains && (
            <>
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="21" result="blots" />
              <feColorMatrix
                in="blots"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 1.38"
                result="blotMask"
              />
              <feFlood className={styles.stain} result="ink" />
              <feComposite in="ink" in2="blotMask" operator="in" result="stainsOnly" />
              <feComposite in="stainsOnly" in2="paper" operator="atop" result="paper" />
            </>
          )}
          <feComposite in="paper" in2={last} operator="in" />
        </>
      )}
    </filter>
  )
}
