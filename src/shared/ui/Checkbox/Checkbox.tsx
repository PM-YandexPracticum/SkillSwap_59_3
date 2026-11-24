import { useEffect, useRef, type ChangeEvent, type ReactNode } from 'react'
import styles from './Checkbox.module.css'

/**
 * Пропсы компонента Checkbox.
 * Компонент используется в фильтрах сайдбара («Навыки», «Город»).
 */
export interface CheckboxProps {
  /** Текст подписи справа от квадратика. Например: «Бизнес и карьера», «Москва». */
  label: ReactNode
  /** Состояние «выбран» (галочка). */
  checked?: boolean
  /** Состояние «выбрана часть подкатегорий» (минус). */
  indeterminate?: boolean
  /** Колбэк при переключении. */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
  /** HTML-атрибут name для группировки чекбоксов. */
  name?: string
  /** Явный id. Если не передан — генерируется автоматически из label. */
  id?: string
  /** Дополнительный класс для тонкой настройки из родителя. */
  className?: string
  /** Отключён ли чекбокс. */
  disabled?: boolean
}

/**
 * Кастомный чекбокс с тремя визуальными состояниями:
 * 1. Пустой (не выбран).
 * 2. С галочкой (checked).
 * 3. С минусом (indeterminate) — когда выбрана только часть подкатегорий.
 *
 * Внутри используется нативный `<input type="checkbox">`, скрытый визуально.
 * Это обеспечивает доступность (клавиатура, скринридеры) и позволяет
 * использовать CSS-псевдоклассы `:checked` и `:indeterminate`.
 */
export function Checkbox({
  label,
  checked = false,
  indeterminate = false,
  onChange,
  name,
  id,
  className,
  disabled = false,
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  /**
   * `indeterminate` — это свойство DOM-элемента, а не HTML-атрибут.
   * В React его нельзя задать через JSX (нет такого пропа), поэтому
   * выставляем императивно через ref. ТЗ прямо требует этот подход.
   */
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  /**
   * Если id не передан — генерируем стабильный id из label,
   * чтобы `htmlFor` у `<label>` корректно связывал текст с input.
   * Это даёт клик по тексту = переключение чекбокса.
   */
  const inputId = id ?? `checkbox-${String(label).replace(/\s+/g, '-').toLowerCase()}`

  return (
    <label
      className={`${styles.wrapper} ${disabled ? styles.disabled : ''} ${className ?? ''}`.trim()}
      htmlFor={inputId}
    >
      <input
        ref={inputRef}
        type="checkbox"
        id={inputId}
        name={name}
        className={styles.input}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      {/* Декоративный квадратик — визуальная часть, скрыта от скринридеров */}
      <span className={styles.box} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </label>
  )
}