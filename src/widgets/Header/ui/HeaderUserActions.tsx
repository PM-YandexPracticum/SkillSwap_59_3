import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import defaultAvatar from '@/entities/user/ui/user-icon-default.svg'
import { ROUTES } from '@/shared/lib/constants'
import { ProfileMenu } from './ProfileMenu'
import styles from './HeaderUserActions.module.css'

export type HeaderUserActionsProps = {
  name: string
  photo: string
  hasNotifications?: boolean
  isNotificationsOpen?: boolean
  onToggleNotifications?: () => void
  onLogout: () => void
}

export function HeaderUserActions({
  name,
  photo,
  hasNotifications = false,
  isNotificationsOpen = false,
  onToggleNotifications,
  onLogout,
}: HeaderUserActionsProps) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  return (
    <div className={styles.userActions}>
      <div className={styles.iconGroup}>
        <button
          type="button"
          className={`${styles.iconButton} ${isNotificationsOpen ? styles.active : ''}`}
          aria-expanded={isNotificationsOpen}
          aria-label={hasNotifications ? 'Уведомления: есть новые' : 'Уведомления'}
          onClick={onToggleNotifications}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          {hasNotifications && <span className={styles.dot} aria-hidden="true" />}
        </button>

        <NavLink
          to={ROUTES.FAVORITES}
          aria-label="Избранное"
          className={({ isActive }) => `${styles.iconButton} ${isActive ? styles.active : ''}`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
          </svg>
        </NavLink>
      </div>

      <div className={styles.profile} onMouseDown={(event) => event.stopPropagation()}>
        <button
          type="button"
          className={styles.profileTrigger}
          aria-haspopup="menu"
          aria-expanded={isProfileMenuOpen}
          onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
        >
          <span className={styles.name}>{name}</span>

          <img
            className={styles.avatar}
            src={photo}
            alt={name}
            onError={(event) => {
              event.currentTarget.src = defaultAvatar
            }}
          />
        </button>

        <ProfileMenu
          isOpen={isProfileMenuOpen}
          onClose={() => setIsProfileMenuOpen(false)}
          onLogout={onLogout}
        />
      </div>
    </div>
  )
}