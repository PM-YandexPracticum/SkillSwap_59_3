import { useState, useRef, useEffect, useId, type ChangeEvent, type MouseEvent } from 'react'
import styles from './CityCombobox.module.css'

// Тестовый массив городов.
// В будущем его можно заменить на данные из public/db (или передать через пропс cities).
const CITIES = ['Санкт-Петербург', 'Самара', 'Саратов', 'Москва', 'Казань', 'Екатеринбург', 'Нижний Новгород']

interface CityComboboxProps {
  cities?: readonly string[]
  /** Подпись над полем. По умолчанию "Город". */
  label?: string
  /** Текст-заглушка, когда поле пустое. */
  placeholder?: string
  /** Внешнее значение (для контролируемого режима). */
  value?: string
  /** Колбэк при изменении значения (ввод или выбор из списка). */
  onChange?: (value: string) => void
}

/**
 * Комбобокс для выбора города.
 */
export function CityCombobox({
  cities = CITIES,
  label = 'Город',
  placeholder = 'Не указан',
  value,
  onChange,
}: CityComboboxProps) {
  // Внутреннее состояние ввода. Если value не передан — компонент "неконтролируемый".
  const [inputValue, setInputValue] = useState(value ?? '')
  // Открыт ли выпадающий список.
  const [isOpen, setIsOpen] = useState(false)

  // Ссылка на корневой div — нужна, чтобы понять, был ли клик внутри компонента.
  const wrapperRef = useRef<HTMLDivElement>(null)

  // useId генерирует уникальный id для связки label и input.
  const inputId = useId()

  // Синхронизация внешнего value с внутренним состоянием (чтобы город подтягивался при загрузке)
  useEffect(() => {
    setInputValue(value ?? '')
  }, [value])

  // Закрытие списка при клике вне компонента.
  useEffect(() => {
    function handleClickOutside(event: globalThis.MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Обработчик ввода: обновляет значение, открывает список и пробрасывает onChange наверх.
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    setIsOpen(true)
    onChange?.(e.target.value)
  }

  // Очистка поля.
  const handleClear = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    setInputValue('')
    setIsOpen(false)
    onChange?.('')
  }

  // Выбор города из списка: записываем значение и закрываем список.
  const handleSelectCity = (city: string) => {
    setInputValue(city)
    setIsOpen(false)
    onChange?.(city)
  }

  // Фильтрация без учёта регистра.
  const filteredCities = cities.filter(city =>
    city.toLowerCase().includes(inputValue.toLowerCase())
  )

  return (
    <div
      className={`${styles.wrapper} ${isOpen ? styles.wrapperOpen : ''}`}
      ref={wrapperRef}
    >
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>

      <div className={`${styles.combobox} ${isOpen ? styles.open : ''}`}>
        <div className={styles.inputWrapper}>
          <input
            id={inputId}
            type="text"
            className={styles.input}
            value={inputValue}
            onChange={handleInputChange}
            onClick={() => setIsOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Tab') setIsOpen(false)
            }}
            placeholder={placeholder}
          />

          {inputValue ? (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
              tabIndex={-1}
            >
              ✕
            </button>
          ) : (
            <span className={styles.arrow} />
          )}
        </div>

        {isOpen && (
          <div className={styles.dropdownContainer}>
            <ul className={styles.dropdown} tabIndex={-1}>
              {filteredCities.length > 0 ? (
                filteredCities.map(city => (
                  <li
                    key={city}
                    className={styles.dropdownItem}
                    onClick={() => handleSelectCity(city)}
                  >
                    {city}
                  </li>
                ))
              ) : (
                <li className={styles.emptyItem}>Ничего не найдено</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
