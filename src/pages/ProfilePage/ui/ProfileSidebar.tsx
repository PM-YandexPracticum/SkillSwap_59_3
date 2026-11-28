import { NavLink } from 'react-router-dom'
import styles from './ProfileSidebar.module.css'
import { ROUTES } from '@/shared/lib/constants'
import { MenuIcon } from './MenuIcon'

export function ProfileSidebar() {
  /* path реализован заглушками, данные маршруты не добавлялись в файл src/shared/lib/constants.ts, страниц не существует - переход на ошибку 404 */
  const menuItems = [
    { title: 'Заявки', path: '/profile/applications', icon: 'mail' },
    { title: 'Мои обмены', path: '/profile/exchanges', icon: 'message' },
    { title: 'Избранное', path: '/profile/favorites', icon: 'heart' },
    { title: 'Мои навыки', path: '/profile/skills', icon: 'bulb' },
    { title: 'Личные данные', path: ROUTES.PROFILE, icon: 'user' },
  ] as const

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.navigation} aria-label="Меню профиля">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
          >
            <MenuIcon name={item.icon} />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
