import { useId, type ChangeEvent, type TextareaHTMLAttributes } from 'react'
import styles from './Textarea.module.css'

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  label?: string
  placeholder?: string
  onChange?: (value: string) => void
}

export function Textarea({
  label = 'Описание',
  placeholder = 'Коротко опишите, чему можете научить',
  onChange,
  ...rest
}: TextareaProps) {
  const textareaId = useId()

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e.target.value)
  }

  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor={textareaId}>
        {label}
      </label>

      {/* Обертка для рамки и скруглений */}
      <div className={styles.textareaWrapper}>
        <textarea
          id={textareaId}
          className={styles.textarea}
          placeholder={placeholder}
          onChange={handleChange}
          {...rest}
        />
      </div>
    </div>
  )
}