'use client'

import { forwardRef, useId, useState, type ComponentPropsWithoutRef } from 'react'
import { clsx } from 'clsx'
import { LampPostArt, LanternArt, TaperArt, TrackArt } from './SwitchArt'
import styles from './Switch.module.css'

export type SwitchVariant = 'flame' | 'taper' | 'lamppost' | 'lantern'

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<'button'>, 'value' | 'defaultValue'> {
  /**
   * Whether the switch is on. Pass it with `onCheckedChange` to control the
   * switch; leave it out to let the switch keep its own state.
   */
  checked?: boolean
  /**
   * Whether the switch starts on, when it keeps its own state.
   * @default false
   */
  defaultChecked?: boolean
  /** Called with the new state when the switch is turned on or off. */
  onCheckedChange?: (checked: boolean) => void
  /**
   * How the switch is drawn. Turned on, a flame is lit in each:
   * - `flame`: a track that fills with warm light, with a candle flame for its thumb.
   * - `taper`: a tall candle in a brass candlestick.
   * - `lamppost`: an iron lamp post with two lanterns.
   * - `lantern`: a lantern on a wall bracket.
   *
   * The last three are taller than a line of text.
   * @default 'flame'
   */
  variant?: SwitchVariant
}

/**
 * A setting that is on or off, such as "Show hidden paths", and takes effect
 * at once. Turned on, a candle flame is lit and slowly grows; turned off, it
 * goes out with a wisp of smoke. Assistive technology reads it as a switch
 * (`role="switch"`). Its label is its children, or `aria-label` when there
 * are none.
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    checked: checkedProp,
    defaultChecked = false,
    onCheckedChange,
    variant = 'flame',
    type = 'button',
    className,
    onClick,
    children,
    ...rest
  },
  ref,
) {
  const [uncontrolled, setUncontrolled] = useState(defaultChecked)
  const controlled = checkedProp !== undefined
  const checked = controlled ? checkedProp : uncontrolled

  // useId returns characters like ":" that are not safe inside url(#…) references.
  const id = `elven-switch${useId().replace(/[^\w-]/g, '')}`

  // Smoke rises only when a lit flame goes out, not when a switch first renders off.
  // Lighting it again removes the attribute, so the wisp plays afresh each time.
  const [hasBeenLit, setHasBeenLit] = useState(checked)
  if (checked && !hasBeenLit) setHasBeenLit(true)
  const snuffed = hasBeenLit && !checked

  return (
    <button
      ref={ref}
      type={type}
      role="switch"
      aria-checked={checked}
      data-state={checked ? 'checked' : 'unchecked'}
      data-variant={variant}
      data-snuffed={snuffed || undefined}
      className={clsx(styles.switch, className)}
      onClick={(event) => {
        onClick?.(event)
        // A handler can keep the switch as it is by preventing the default, as on a native checkbox.
        if (event.defaultPrevented) return
        if (!controlled) setUncontrolled(!checked)
        onCheckedChange?.(!checked)
      }}
      {...rest}
    >
      {variant === 'flame' && <TrackArt id={id} />}
      {variant === 'taper' && <TaperArt id={id} />}
      {variant === 'lamppost' && <LampPostArt id={id} />}
      {variant === 'lantern' && <LanternArt id={id} />}
      {children != null && <span className={styles.label}>{children}</span>}
    </button>
  )
})

Switch.displayName = 'Switch'
