import { Link } from 'react-router-dom'
import { Logo } from '@/shared/ui/Logo'
import { ROUTES } from '@/shared/lib/constants'
import styles from './Footer.module.css'

const groups = [
  [
    { label: 'О проекте', to: '/about' },
    { label: 'Все навыки', to: ROUTES.ALL_SKILLS },
  ],
  [
    { label: 'Контакты', to: '/contacts' },
    { label: 'Блог', to: '/blog' },
  ],
  [
    { label: 'Политика конфиденциальности', to: '/privacy' },
    { label: 'Пользовательское соглашение', to: '/terms' },
  ],
]

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link to={ROUTES.HOME} className={styles.logo} aria-label="SkillSwap — главная">
          <Logo />
        </Link>
        <nav className={styles.nav} aria-label="Навигация в подвале сайта">
          {groups.map((group) => (
            <ul key={group[0].to} className={styles.list}>
              {group.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>
        <p className={styles.copyright}>SkillSwap — 2025</p>
      </div>
    </footer>
  )
}
