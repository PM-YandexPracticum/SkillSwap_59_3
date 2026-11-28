import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import styles from './SelectField.module.css'

export type SelectFieldOption = {
  value: string
  label: string
}

export type SelectFieldProps = {
  label: string
  value: string
  options: readonly SelectFieldOption[]
  onChange: (value: string) => void
  placeholder?: string
  id?: string
  name?: string
  disabled?: boolean
  defaultOpen?: boolean
}

export function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder = 'Не указан',
  id,
  name,
  disabled = false,
  defaultOpen = false,
}: SelectFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const listId = `${fieldId}-list`
  const labelId = `${fieldId}-label`
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(defaultOpen)
  const [activeIndex, setActiveIndex] = useState(-1)
  const selected = options.find((option) => option.value === value)
  const expanded = open && !disabled

  useEffect(() => {
    if (!expanded) return

    function handleOutside(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutside)
    return () => document.removeEventListener('pointerdown', handleOutside)
  }, [expanded])

  function showOptions() {
    const index = options.findIndex((option) => option.value === value)
    setActiveIndex(index >= 0 ? index : 0)
    setOpen(true)
  }

  function choose(option: SelectFieldOption) {
    onChange(option.value)
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'Tab') {
      setOpen(false)
      return
    }
    if (event.key === 'Escape' && expanded) {
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!expanded) {
        showOptions()
      } else {
        const direction = event.key === 'ArrowDown' ? 1 : -1
        setActiveIndex((index) => Math.max(0, Math.min(options.length - 1, index + direction)))
      }
      return
    }
    if (expanded && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault()
      setActiveIndex(event.key === 'Home' ? 0 : options.length - 1)
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      const option = options[activeIndex]
      if (!expanded) showOptions()
      else if (option) choose(option)
      else setOpen(false)
    }
  }

  return (
    <div className={styles.root} ref={rootRef}>
      <label id={labelId} htmlFor={fieldId}>
        {label}
      </label>
      <div className={`${styles.control} ${expanded ? styles.open : ''}`}>
        <button
          ref={triggerRef}
          id={fieldId}
          type="button"
          role="combobox"
          aria-labelledby={`${labelId} ${fieldId}-value`}
          aria-expanded={expanded}
          aria-controls={expanded ? listId : undefined}
          aria-haspopup="listbox"
          aria-activedescendant={
            expanded && options[activeIndex] ? `${listId}-${activeIndex}` : undefined
          }
          disabled={disabled}
          className={styles.trigger}
          onClick={() => (expanded ? setOpen(false) : showOptions())}
          onKeyDown={handleKeyDown}
          onBlur={() => setOpen(false)}
        >
          <span
            id={`${fieldId}-value`}
            className={!selected || value === '' ? styles.placeholder : styles.value}
          >
            {selected?.label ?? placeholder}
          </span>
          <svg
            className={styles.arrow}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m5 9 7 7 7-7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {expanded && (
          <ul id={listId} role="listbox" aria-labelledby={labelId} className={styles.options}>
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={option.value === value}
                className={`${styles.option} ${index === activeIndex ? styles.highlighted : ''}`}
                onPointerDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(option)}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
      {name && <input type="hidden" name={name} value={value} disabled={disabled} />}
    </div>
  )
}
