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
 *
 * Реализует:
 * - ввод текста с фильтрацией списка;
 * - открытие списка по клику на поле;
 * - закрытие по клику вне компонента и по Tab;
 * - очистку значения через крестик.
 *
 * Доступность: label связан с input через useId(), скролл-контейнер
 * исключён из цепочки табуляции (tabIndex={-1}), крестик тоже.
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
  // Это важно, если на странице несколько таких компонентов.
  const inputId = useId()

  // Закрытие списка при клике вне компонента.
  // Слушаем mousedown на document, а не на самом компоненте — так надёжнее.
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

  // Очистка поля. stopPropagation нужен, чтобы клик по крестику
  // не открывал список заново (он всплывает до onClick инпута).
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

  // Фильтрация без учёта регистра: "са" → Санкт-Петербург, Самара, Саратов.
  const filteredCities = cities.filter(city =>
    city.toLowerCase().includes(inputValue.toLowerCase())
  )

  return (
    <div
      className={`${styles.wrapper} ${isOpen ? styles.wrapperOpen : ''}`}
      ref={wrapperRef}
    >
      {/* Связка label и input: клик по подписи ставит курсор в поле */}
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
            // По Tab закрываем список, чтобы он не «висел» при уходе на следующее поле.
            onKeyDown={(e) => {
              if (e.key === 'Tab') setIsOpen(false)
            }}
            placeholder={placeholder}
          />

          {/* Если есть текст — показываем крестик, иначе — стрелку вниз */}
          {inputValue ? (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
              // Убираем крестик из табуляции — Tab сразу идёт к следующему полю формы.
              tabIndex={-1}
            >
              ✕
            </button>
          ) : (
            <span className={styles.arrow} />
          )}
        </div>

        {/* Выпадающий список. Рендерится только когда открыт. */}
        {isOpen && (
          <div className={styles.dropdownContainer}>
            {/* tabIndex={-1} убирает чёрную рамку браузера вокруг скролл-контейнера */}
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