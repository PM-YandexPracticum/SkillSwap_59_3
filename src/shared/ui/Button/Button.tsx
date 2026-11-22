import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  icon?: ReactNode
}

export function Button({ children, icon, className = '', type = 'button', ...props }: ButtonProps) {
  const classes = className.split(/\s+/).filter(Boolean).map(name => styles[name] ?? name)
  return <button type={type} className={[styles.button, ...classes].join(' ')} {...props}>
    {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
    {children}
  </button>
}
