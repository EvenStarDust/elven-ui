'use client'

import { forwardRef, useState, type ComponentPropsWithoutRef } from 'react'
import { clsx } from 'clsx'
import styles from './Toggle.module.css'

export type ToggleSize = 'sm' | 'md' | 'lg'
export type ToggleIndicator = 'ribbon' | 'glow'

export interface ToggleProps extends Omit<ComponentPropsWithoutRef<'button'>, 'value' | 'defaultValue'> {
  /**
   * Whether the toggle is pressed. Pass it with `onPressedChange` to control
   * the toggle; leave it out to let the toggle keep its own state.
   */
  pressed?: boolean
  /**
   * Whether the toggle starts pressed, when it keeps its own state.
   * @default false
   */
  defaultPressed?: boolean
  /** Called with the new state when the toggle is pressed or released. */
  onPressedChange?: (pressed: boolean) => void
  /**
   * What shows that the toggle is pressed: a red bookmark `ribbon` that drops
   * from the top edge, or a warm candlelight `glow` that lights the button
   * from within and fades when it is released.
   * @default 'ribbon'
   */
  indicator?: ToggleIndicator
  /**
   * Height and text size, matching `Button`'s sizes.
   * @default 'md'
   */
  size?: ToggleSize
}

/**
 * A button that stays pressed until it is pressed again, such as Bold in a
 * toolbar or a "Keep" mark. When pressed, a red bookmark ribbon drops from
 * its top edge, or it fills with candlelight. Assistive technology reads it as a toggle button
 * (`aria-pressed`); its label should stay the same in both states.
 */
export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  {
    pressed: pressedProp,
    defaultPressed = false,
    onPressedChange,
    indicator = 'ribbon',
    size = 'md',
    type = 'button',
    className,
    onClick,
    children,
    ...rest
  },
  ref,
) {
  const [uncontrolled, setUncontrolled] = useState(defaultPressed)
  const controlled = pressedProp !== undefined
  const pressed = controlled ? pressedProp : uncontrolled


  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={pressed}
      data-state={pressed ? 'on' : 'off'}
      data-indicator={indicator}
      data-size={size}
      className={clsx(styles.toggle, className)}
      onClick={(event) => {
        onClick?.(event)
        // A handler can keep the toggle as it is by preventing the default, as on a native checkbox.
        if (event.defaultPrevented) return
        if (!controlled) setUncontrolled(!pressed)
        onPressedChange?.(!pressed)
      }}
      {...rest}
    >
      <span className={styles.label}>{children}</span>
      {indicator === 'ribbon' && <span className={styles.ribbon} aria-hidden="true" />}
    </button>
  )
})

Toggle.displayName = 'Toggle'
