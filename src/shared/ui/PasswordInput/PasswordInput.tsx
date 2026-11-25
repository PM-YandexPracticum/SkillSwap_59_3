import { useState } from 'react';
import eyeIcon from './eye.svg';
import styles from './PasswordInput.module.css';

interface PasswordInputProps {
  label: string;
  placeholder: string;
  name: string;
  error?: string;
}

const PasswordInput = ({
  label,
  placeholder,
  name,
  error,
}: PasswordInputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor={name}>
        {label}
      </label>

      <div className={styles.inputWrapper}>
        <input
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          id={name}
          name={name}
          type={isPasswordVisible ? 'text' : 'password'}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />

        <button
          className={styles.toggleButton}
          type="button"
          onClick={() => setIsPasswordVisible((visible) => !visible)}
          aria-label={isPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'}
        >
          <img src={eyeIcon} alt="" />
        </button>
      </div>
      {error && (
        <span id={`${name}-error`} className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
};

export default PasswordInput;