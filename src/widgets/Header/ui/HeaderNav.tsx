import { Link } from 'react-router-dom'
import styles from './HeaderNav.module.css'

type HeaderNavProps = {
  onOpenSkills: () => void
  skillsOpen?: boolean
}

export function HeaderNav({ onOpenSkills, skillsOpen = false }: HeaderNavProps) {
  return (
    <nav aria-label="Основная навигация" className={styles.nav}>
      <ul className={styles.list}>
        <li><Link className={styles.link} to="/about">О проекте</Link></li>
        <li>
          <button type="button" className={styles.link} onClick={onOpenSkills} aria-haspopup="dialog" aria-expanded={skillsOpen}>
            Все навыки <span className={styles.chevron} aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  )
}
