import { useEffect, useId, useRef, useState, type FocusEvent } from 'react'
import { Checkbox } from '@/shared/ui/Checkbox'
import styles from './SkillMultiSelect.module.css'

export type SkillMultiSelectOption = {
  value: string
  label: string
}

export type SkillMultiSelectProps = {
  label: string
  hint?: string
  options?: readonly SkillMultiSelectOption[]
  value?: string[]
  defaultValue?: string[]
  onChange?: (value: string[]) => void
  placeholder?: string
  id?: string
  name?: string
  defaultOpen?: boolean
  disabled?: boolean
}

/** Тестовые категории из сайдбара. Передаются через пропс options. */
export const DEFAULT_SKILL_OPTIONS: readonly SkillMultiSelectOption[] = [
  { value: 'business', label: 'Бизнес и карьера' },
  { value: 'creativity', label: 'Творчество и искусство' },
  { value: 'languages', label: 'Иностранные языки' },
  { value: 'education', label: 'Образование и развитие' },
  { value: 'health', label: 'Здоровье и лайфстайл' },
]

export function SkillMultiSelect({
  label,
  hint,
  options = DEFAULT_SKILL_OPTIONS,
  value,
  defaultValue = [],
  onChange,
  placeholder = 'Выберите навыки',
  id,
  name,
  defaultOpen = false,
  disabled = false,
}: SkillMultiSelectProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const listId = `${fieldId}-list`
  const labelId = `${fieldId}-label`
  const hintId = `${fieldId}-hint`

  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const [open, setOpen] = useState(defaultOpen)
  const [localValue, setLocalValue] = useState<string[]>(defaultValue)

  const selectedValues = value ?? localValue
  const selectedLabels = options
    .filter((option) => selectedValues.includes(option.value))
    .map((option) => option.label)

  useEffect(() => {
    if (!open || disabled) return

    function handleOutside(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handleOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open, disabled])

  function toggleOption(optionValue: string) {
    const next = selectedValues.includes(optionValue)
      ? selectedValues.filter((item) => item !== optionValue)
      : [...selectedValues, optionValue]

    if (value === undefined) setLocalValue(next)
    onChange?.(next)
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget

    if (!(next instanceof Node) || !event.currentTarget.contains(next)) {
      setOpen(false)
    }
  }

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${open ? styles.open : ''} ${disabled ? styles.disabled : ''}`.trim()}
      onBlur={handleBlur}
    >
      <label id={labelId} className={styles.label} htmlFor={fieldId}>
        {label}
      </label>

      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}

      <div className={styles.control}>
        <button
          ref={triggerRef}
          id={fieldId}
          type="button"
          className={styles.trigger}
          disabled={disabled}
          aria-labelledby={`${labelId} ${fieldId}-value`}
          aria-describedby={hint ? hintId : undefined}
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-haspopup="true"
          onClick={() => setOpen((current) => !current)}
        >
          <span
            id={`${fieldId}-value`}
            className={selectedLabels.length > 0 ? styles.value : styles.placeholder}
          >
            {selectedLabels.length > 0 ? selectedLabels.join(', ') : placeholder}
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

        {open && !disabled && (
          <div id={listId} role="group" aria-labelledby={labelId} className={styles.dropdown}>
            {options.map((option) => (
              <div className={styles.option} key={option.value}>
                <Checkbox
                  id={`${fieldId}-${option.value}`}
                  label={option.label}
                  checked={selectedValues.includes(option.value)}
                  disabled={disabled}
                  onChange={() => toggleOption(option.value)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {name &&
        selectedValues.map((optionValue) => (
          <input
            key={optionValue}
            type="hidden"
            name={name}
            value={optionValue}
            disabled={disabled}
          />
        ))}
    </div>
  )
}
