import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import { ButtonLink } from '@/shared/ui/Button'
import { Logo } from '@/shared/ui/Logo'
import { LOCAL_STORAGE_KEYS, ROUTES } from '@/shared/lib/constants'
import { useLocalStorage } from '@/shared/hooks/useLocalStorage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { logoutUser } from '@/features/auth/model/authSlice'
import { SkillCategoriesList } from '@/entities/skill/ui/SkillCategoriesList'
import { NotificationsPopover } from '@/widgets/notifications'
import {
  clearViewedNotifications,
  formatNotificationDate,
  markAllNotificationsRead,
  NOTIFICATIONS_UPDATED_EVENT,
  readNotifications,
  type StoredNotification,
} from '@/shared/lib/notifications'
import { HeaderNav } from './HeaderNav'
import { HeaderUserActions } from './HeaderUserActions'
import { SearchInput } from './SearchInput'
import styles from './Header.module.css'

export function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const dispatch = useAppDispatch()

  const searchQuery = searchParams.get('search') || ''
  const [query, setQuery] = useState(searchQuery)

  const [skillsOpen, setSkillsOpen] = useState(false)
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>(LOCAL_STORAGE_KEYS.THEME, 'light')
  const dialog = useRef<HTMLDialogElement>(null)
  const notificationsContainerRef = useRef<HTMLDivElement>(null)
  const { currentUserId, status } = useAppSelector((state) => state.auth)
  const currentUser = useAppSelector((state) =>
    state.users.users.find((user) => user.id === currentUserId),
  )
  const isSessionChecked = status !== 'idle' && status !== 'loading'

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState<StoredNotification[]>(() =>
    readNotifications(currentUserId),
  )

  const syncNotifications = useCallback(() => {
    setNotifications(readNotifications(currentUserId))
  }, [currentUserId])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    setQuery(searchQuery)
  }, [searchQuery])

  useEffect(() => {
    syncNotifications()
    setIsNotificationsOpen(false)
  }, [currentUserId, syncNotifications])

  useEffect(() => {
    function handleCustomUpdate(event: Event) {
      const customEvent = event as CustomEvent<{ userId?: string | number }>
      if (!currentUserId || customEvent.detail?.userId === String(currentUserId)) {
        syncNotifications()
      }
    }

    function handleStorage(event: StorageEvent) {
      if (!currentUserId) return
      if (event.key === `skillswap_notifications_${currentUserId}`) {
        syncNotifications()
      }
    }

    window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, handleCustomUpdate)
    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, handleCustomUpdate)
      window.removeEventListener('storage', handleStorage)
    }
  }, [currentUserId, syncNotifications])

  useEffect(() => {
    if (!isNotificationsOpen) return

    function handleOutsideClick(event: MouseEvent) {
      if (
        notificationsContainerRef.current &&
        !notificationsContainerRef.current.contains(event.target as Node)
      ) {
        setIsNotificationsOpen(false)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsNotificationsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isNotificationsOpen])

  const hasNotifications = notifications.some((item) => !item.read)

  const newNotifications = notifications
    .filter((item) => !item.read)
    .map((item) => ({
      id: item.id,
      title: item.text,
      description: '',
      date: formatNotificationDate(item.createdAt),
    }))

  const viewedNotifications = notifications
    .filter((item) => item.read)
    .map((item) => ({
      id: item.id,
      title: item.text,
      description: '',
      date: formatNotificationDate(item.createdAt),
    }))

  function handleReadAll() {
    if (!currentUserId) return
    setNotifications(markAllNotificationsRead(currentUserId))
  }

  function handleClearViewed() {
    if (!currentUserId) return
    setNotifications(clearViewedNotifications(currentUserId))
  }

  function openSkills() {
    if (dialog.current?.open) {
      dialog.current.close()
      return
    }
    dialog.current?.showModal()
    setSkillsOpen(true)
  }

  function closeSkills() {
    dialog.current?.close()
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('search', query.trim())
    navigate({ pathname: ROUTES.HOME, search: params.toString() })
  }

  function handleSearchChange(value: string) {
    setQuery(value)
    if (!value.trim()) {
      const params = new URLSearchParams(location.search)
      if (params.has('search')) {
        params.delete('search')
        navigate({ pathname: ROUTES.HOME, search: params.toString() }, { replace: true })
      }
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to={ROUTES.HOME} className={styles.logo} aria-label="SkillSwap — главная">
          <Logo />
        </Link>
        <HeaderNav onOpenSkills={openSkills} skillsOpen={skillsOpen} />
        <SearchInput value={query} onChange={handleSearchChange} onSubmit={submitSearch} />
        <div className={styles.actions}>
          <button
            className={styles.theme}
            type="button"
            aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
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
              {theme === 'light' ? (
                <path d="M21 13.1A9 9 0 0 1 10.9 3 9 9 0 1 0 21 13.1Z" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </>
              )}
            </svg>
          </button>
          {isSessionChecked && currentUser ? (
            <div ref={notificationsContainerRef} className={styles.notificationsWrapper}>
              <HeaderUserActions
                name={currentUser.name}
                photo={currentUser.photo}
                hasNotifications={hasNotifications}
                isNotificationsOpen={isNotificationsOpen}
                onToggleNotifications={() => setIsNotificationsOpen((prev) => !prev)}
                onLogout={() => {
                  setIsNotificationsOpen(false)
                  void dispatch(logoutUser())
                }}
              />
              {isNotificationsOpen && (
                <NotificationsPopover
                  newNotifications={newNotifications}
                  viewedNotifications={viewedNotifications}
                  onReadAll={handleReadAll}
                  onClear={handleClearViewed}
                />
              )}
            </div>
          ) : isSessionChecked ? (
            <>
              <ButtonLink to={ROUTES.LOGIN} className="outline w-92">
                Войти
              </ButtonLink>
              <ButtonLink to={ROUTES.REGISTER} className="filled w-208">
                Зарегистрироваться
              </ButtonLink>
            </>
          ) : null}
        </div>
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        onClose={() => setSkillsOpen(false)}
        onClick={(event) => {
          if (event.target === dialog.current) closeSkills()
        }}
        aria-label="Все навыки"
      >
        <div className={styles.dialogBody}>
          <SkillCategoriesList />
        </div>
      </dialog>
    </header>
  )
}