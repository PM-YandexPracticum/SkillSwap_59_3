import { forwardRef, useId, useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import eyeIcon from './eye.svg'
import styles from './PasswordInput.module.css'

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
  error?: string
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, placeholder, name, error, id, disabled, ...inputProps }, ref) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)
    const generatedId = useId()
    const inputId = id ?? generatedId
    const errorId = `${inputId}-error`

    return (
      <div className={styles.wrapper}>
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>

        <div className={styles.inputWrapper}>
          <input
            {...inputProps}
            ref={ref}
            className={`${styles.input} ${error ? styles.inputError : ''}`}
            id={inputId}
            name={name}
            type={isPasswordVisible ? 'text' : 'password'}
            placeholder={placeholder}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />

          <button
            className={styles.toggleButton}
            type="button"
            disabled={disabled}
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            aria-label={isPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'}
          >
            <img src={eyeIcon} alt="" />
          </button>
        </div>
        {error && (
          <span id={errorId} className={styles.error}>
            {error}
          </span>
        )}
      </div>
    )
  },
)

PasswordInput.displayName = 'PasswordInput'

export default PasswordInput
