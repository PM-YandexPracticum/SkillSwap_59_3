import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

type ButtonLinkProps = ComponentProps<typeof Link> & {
  children: ReactNode
}

export function ButtonLink({ children, className = '', ...props }: ButtonLinkProps) {
  const classes = className.split(/\s+/).filter(Boolean).map(name => styles[name] ?? name)
  return <Link className={[styles.button, ...classes].join(' ')} {...props}>{children}</Link>
}
