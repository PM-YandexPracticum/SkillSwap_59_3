import styles from './Input.module.css';

interface InputProps {
  label: string;
  placeholder: string;
  name: string;
  type?: string;
  error?: string;
}

const Input = ({
  label,
  placeholder,
  name,
  type = 'text',
  error,
}: InputProps) => {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor={name}>
        {label}
      </label>

      <input
        className={`${styles.input} ${error ? styles.inputError : ''}`}
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />

      {error && (
        <span
          id={`${name}-error`}
          className={styles.error}
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;