'use client'

import { forwardRef, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import * as RadixSelect from '@radix-ui/react-select'
import { clsx } from 'clsx'
import { ChevronDownIcon, ChevronUpIcon, ErrorIcon } from '../../icons'
import styles from './Select.module.css'

export type SelectSize = 'sm' | 'md' | 'lg'
export type SelectFrame = 'line' | 'box'

export interface SelectProps {
  /** The options: `SelectItem`s, optionally in `SelectGroup`s with `SelectSeparator`s between them. */
  children?: ReactNode
  /** The chosen value, for controlled use. Pair with `onValueChange`. */
  value?: string
  /** The value chosen at first, for uncontrolled use. */
  defaultValue?: string
  /** Called with the new value when an option is chosen. */
  onValueChange?: (value: string) => void
  /** Whether the banner is open, for controlled use. Pair with `onOpenChange`. */
  open?: boolean
  /**
   * Whether the banner is open at first, for uncontrolled use.
   * @default false
   */
  defaultOpen?: boolean
  /** Called when the banner opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** Visible label, linked to the field. Without it, pass `aria-label` so the field still has a name. */
  label?: ReactNode
  /** Extra guidance shown under the field and read out with it. */
  hint?: ReactNode
  /** Error message. When set, the field is marked invalid and the message is read out with it. */
  error?: ReactNode
  /** Shown in the field while nothing is chosen. */
  placeholder?: ReactNode
  /**
   * Height and text size. Matches inputs and buttons of the same size.
   * @default 'md'
   */
  size?: SelectSize
  /**
   * `line` is a single ruled line under the text, `box` a border on all four sides, as on `Input`.
   * @default 'line'
   */
  frame?: SelectFrame
  /** Prevents choosing. */
  disabled?: boolean
  /** Marks the field as required in forms. */
  required?: boolean
  /** When set, the value is submitted with forms under this name. */
  name?: string
  /** The id of a form to submit the value with, when the field is outside it. */
  form?: string
  /** Hint for the browser's autofill. */
  autoComplete?: string
  /** Reading direction. Taken from the field's own direction, as set by `dir` on an ancestor, when left out. */
  dir?: 'ltr' | 'rtl'
  /** The id of the field's button. Generated when left out. */
  id?: string
  /** Goes on the wrapper, with `style`. */
  className?: string
  style?: CSSProperties
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
}

// Gap between the field and the rod the banner hangs from, and the margin kept from the screen's edges.
const SIDE_OFFSET = 6
const COLLISION_PADDING = 12

/**
 * A field that opens a linen banner of options, hanging from a wooden rod and
 * cut into a swallowtail. Built on Radix Select, so it keeps the native
 * select's keyboard use and typeahead. `className` and `style` go on the
 * wrapper; the ref goes on the field's button.
 */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    children,
    label,
    hint,
    error,
    placeholder,
    size = 'md',
    frame = 'line',
    id,
    className,
    style,
    'aria-label': ariaLabel,
    'aria-labelledby': labelledBy,
    'aria-describedby': describedBy,
    onOpenChange,
    disabled,
    dir,
    ...root
  },
  ref,
) {
  const generatedId = useId()
  const triggerId = id ?? generatedId
  const hintId = `${triggerId}-hint`
  const errorId = `${triggerId}-error`
  const invalid = Boolean(error)

  // The banner is rendered at the end of <body>, outside any themed ancestor, so it takes the field's theme along.
  const fieldRef = useRef<HTMLDivElement>(null)
  const [theme, setTheme] = useState<string>()
  // Radix only knows a direction passed to it and otherwise draws left to right, so the field's own is read here.
  const [ownDir, setOwnDir] = useState<'ltr' | 'rtl'>()
  const readDir = () => {
    const field = fieldRef.current
    if (field) setOwnDir(getComputedStyle(field).direction === 'rtl' ? 'rtl' : 'ltr')
  }
  useEffect(() => {
    if (!dir) readDir()
  }, [dir])

  const change = (next: boolean) => {
    if (next) {
      setTheme(fieldRef.current?.closest('[data-elven-theme]')?.getAttribute('data-elven-theme') ?? undefined)
      if (!dir) readDir()
    }
    onOpenChange?.(next)
  }

  return (
    <div
      ref={fieldRef}
      className={clsx(styles.field, className)}
      style={style}
      data-size={size}
      data-frame={frame}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
    >
      {label && (
        <label className={styles.label} htmlFor={triggerId}>
          {label}
        </label>
      )}
      <RadixSelect.Root {...root} dir={dir ?? ownDir} disabled={disabled} onOpenChange={change}>
        <RadixSelect.Trigger
          ref={ref}
          id={triggerId}
          className={styles.control}
          aria-label={ariaLabel}
          aria-labelledby={labelledBy}
          aria-invalid={invalid || undefined}
          // The error comes first so it is read before the general hint.
          aria-describedby={clsx(describedBy, error && errorId, hint && hintId) || undefined}
        >
          <span className={styles.value}>
            <RadixSelect.Value placeholder={placeholder} />
          </span>
          <RadixSelect.Icon className={styles.icon}>
            <ChevronDownIcon />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content
            className={styles.banner}
            data-elven-theme={theme}
            data-size={size}
            position="popper"
            sideOffset={SIDE_OFFSET}
            collisionPadding={COLLISION_PADDING}
          >
            <span className={styles.rod} aria-hidden="true" />
            <div className={styles.cloth}>
              <RadixSelect.ScrollUpButton className={styles.scroll}>
                <ChevronUpIcon />
              </RadixSelect.ScrollUpButton>
              <RadixSelect.Viewport className={styles.viewport}>{children}</RadixSelect.Viewport>
              <RadixSelect.ScrollDownButton className={styles.scroll}>
                <ChevronDownIcon />
              </RadixSelect.ScrollDownButton>
            </div>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          <ErrorIcon />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
})

Select.displayName = 'Select'

export interface SelectItemProps extends Omit<RadixSelect.SelectItemProps, 'asChild'> {
  /** The value this option stands for. Must be unique within the select and not empty. */
  value: string
  /** Leaves the option visible but not choosable. */
  disabled?: boolean
  /** The text typeahead matches against, when the children are not plain text. */
  textValue?: string
}

/** One option on the banner. The chosen one is marked with a red thread. */
export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { children, className, ...props },
  ref,
) {
  return (
    <RadixSelect.Item ref={ref} className={clsx(styles.item, className)} {...props}>
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
    </RadixSelect.Item>
  )
})

SelectItem.displayName = 'SelectItem'

export interface SelectGroupProps extends Omit<RadixSelect.SelectGroupProps, 'asChild'> {
  /** Heading of the group, read out as the group's name. */
  label: ReactNode
}

/** A named group of options. */
export const SelectGroup = forwardRef<HTMLDivElement, SelectGroupProps>(function SelectGroup(
  { label, children, className, ...props },
  ref,
) {
  return (
    <RadixSelect.Group ref={ref} className={clsx(styles.group, className)} {...props}>
      <RadixSelect.Label className={styles.groupLabel}>{label}</RadixSelect.Label>
      {children}
    </RadixSelect.Group>
  )
})

SelectGroup.displayName = 'SelectGroup'

export type SelectSeparatorProps = Omit<RadixSelect.SelectSeparatorProps, 'asChild'>

/** A stitched seam between groups of options. */
export const SelectSeparator = forwardRef<HTMLDivElement, SelectSeparatorProps>(function SelectSeparator(
  { className, ...props },
  ref,
) {
  return <RadixSelect.Separator ref={ref} className={clsx(styles.separator, className)} {...props} />
})

SelectSeparator.displayName = 'SelectSeparator'
