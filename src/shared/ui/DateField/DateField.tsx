import { useEffect, useId, useRef, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { ru } from 'react-day-picker/locale'
import { Button } from '@/shared/ui/Button'
import styles from './DateField.module.css'

type DateFieldProps = {
  value?: Date
  defaultValue?: Date
  onChange?: (date: Date) => void
  defaultOpen?: boolean
  id?: string
  name?: string
}

const formatDate = (date?: Date) => (date ? date.toLocaleDateString('ru-RU') : '')

export function DateField({
  value,
  defaultValue,
  onChange,
  defaultOpen = false,
  id,
  name = 'birthDate',
}: DateFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  const [saved, setSaved] = useState(defaultValue)
  const selected = value ?? saved

  const [open, setOpen] = useState(defaultOpen)
  const [draft, setDraft] = useState(selected)
  const [month, setMonth] = useState(selected ?? new Date(2000, 3, 1))

  // Синхронизация внешнего value с внутренним состоянием
  useEffect(() => {
    if (value) {
      setSaved(value)
      setDraft(value)
      setMonth(value)
    }
  }, [value])

  useEffect(() => {
    if (!open) return
    const handleOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('pointerdown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }

  const toggle = () => {
    if (open) {
      close()
      return
    }
    setDraft(selected)
    setMonth(selected ?? new Date(2000, 3, 1))
    setOpen(true)
  }

  const confirm = () => {
    if (!draft) return
    setSaved(draft)
    onChange?.(draft)
    close()
  }

  return (
    <div className={styles.root} ref={root}>
      <label className={styles.label} htmlFor={fieldId}>
        Дата рождения
      </label>
      <div className={styles.field}>
        <input
          id={fieldId}
          name={name}
          className={styles.input}
          value={formatDate(selected)}
          placeholder="дд.мм.гггг"
          readOnly
          onClick={toggle}
        />
        <button
          ref={trigger}
          type="button"
          className={styles.trigger}
          aria-label="Календарь даты рождения"
          aria-expanded={open}
          aria-controls={open ? `${fieldId}-calendar` : undefined}
          onClick={toggle}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect
              x="4"
              y="5"
              width="16"
              height="16"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M8 3v4m8-4v4M4 10h16"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01M16 17h.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      {open && (
        <div
          id={`${fieldId}-calendar`}
          className={styles.calendar}
          role="group"
          aria-label="Выбор даты рождения"
        >
          <DayPicker
            mode="single"
            locale={ru}
            weekStartsOn={1}
            month={month}
            onMonthChange={setMonth}
            selected={draft}
            onSelect={setDraft}
            captionLayout="dropdown"
            startMonth={new Date(1900, 0)}
            endMonth={new Date()}
            disabled={{ after: new Date() }}
            showOutsideDays
            fixedWeeks
            hideNavigation
            formatters={{
              formatMonthDropdown: (date) => {
                const text = date.toLocaleDateString('ru-RU', { month: 'long' })
                return text.charAt(0).toUpperCase() + text.slice(1)
              },
              formatWeekdayName: (date) => {
                const text = date.toLocaleDateString('ru-RU', { weekday: 'short' })
                return text.charAt(0).toUpperCase() + text.slice(1)
              },
            }}
            classNames={{
              month_caption: styles.caption,
              dropdowns: styles.dropdowns,
              dropdown_root: styles.dropdownRoot,
              dropdown: styles.dropdown,
              caption_label: styles.captionLabel,
              chevron: styles.chevron,
              month_grid: styles.grid,
              weekday: styles.weekday,
              day: styles.day,
              day_button: styles.dayButton,
              selected: styles.selected,
              outside: styles.outside,
              disabled: styles.disabled,
            }}
          />
          <div className={styles.actions}>
            <Button className={`outline ${styles.cancel}`} onClick={close}>
              Отменить
            </Button>
            <Button className={`filled ${styles.confirm}`} onClick={confirm} disabled={!draft}>
              Выбрать
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
