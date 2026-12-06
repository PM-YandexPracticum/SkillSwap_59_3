import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import { ButtonLink } from '@/shared/ui/Button'
import { Logo } from '@/shared/ui/Logo'
import { LOCAL_STORAGE_KEYS, ROUTES } from '@/shared/lib/constants'
import { useLocalStorage } from '@/shared/hooks/useLocalStorage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { logoutUser } from '@/features/auth/model/authSlice'
import { SkillCategoriesList } from '@/entities/skill/ui/SkillCategoriesList'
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
  const { currentUserId, status } = useAppSelector((state) => state.auth)
  const currentUser = useAppSelector((state) =>
    state.users.users.find((user) => user.id === currentUserId),
  )
  const isSessionChecked = status !== 'idle' && status !== 'loading'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    setQuery(searchQuery)
  }, [searchQuery])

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
            <HeaderUserActions
              name={currentUser.name}
              photo={currentUser.photo}
              onLogout={() => {
                void dispatch(logoutUser())
              }}
            />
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
