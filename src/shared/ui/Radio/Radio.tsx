import type { InputHTMLAttributes } from 'react';
import styles from './Radio.module.css';

type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string;
};

export const Radio = ({ label, ...props }: RadioProps) => {
  return (
    <label className={styles.radio}>
      <input
        type="radio"
        className={styles.input}
        {...props}
      />
      <span className={styles.label}>{label}</span>
    </label>
  );
};
