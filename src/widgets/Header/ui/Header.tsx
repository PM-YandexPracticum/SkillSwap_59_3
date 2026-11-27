import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ButtonLink } from '@/shared/ui/Button'
import { Logo } from '@/shared/ui/Logo'
import { LOCAL_STORAGE_KEYS, ROUTES, SKILL_CATEGORIES } from '@/shared/lib/constants'
import { useLocalStorage } from '@/shared/hooks/useLocalStorage'
import { HeaderNav } from './HeaderNav'
import { SearchInput } from './SearchInput'
import styles from './Header.module.css'

export function Header() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [skillsOpen, setSkillsOpen] = useState(false)
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>(LOCAL_STORAGE_KEYS.THEME, 'light')
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function openSkills() {
    dialog.current?.showModal()
    setSkillsOpen(true)
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('search', query.trim())
    navigate({ pathname: ROUTES.HOME, search: params.toString() })
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to={ROUTES.HOME} className={styles.logo} aria-label="SkillSwap — главная">
          <Logo />
        </Link>
        <HeaderNav onOpenSkills={openSkills} skillsOpen={skillsOpen} />
        <SearchInput value={query} onChange={setQuery} onSubmit={submitSearch} />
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
          <ButtonLink to={ROUTES.LOGIN} className="outline w-92">
            Войти
          </ButtonLink>
          <ButtonLink to={ROUTES.REGISTER} className="filled w-208">
            Зарегистрироваться
          </ButtonLink>
        </div>
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        onClose={() => setSkillsOpen(false)}
        aria-labelledby="header-skills-title"
      >
        <div className={styles.dialogHeading}>
          <h2 id="header-skills-title">Все навыки</h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Закрыть">
            ×
          </button>
        </div>
        <ul className={styles.categories}>
          {SKILL_CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                to={{ pathname: ROUTES.HOME, search: new URLSearchParams({ category }).toString() }}
                onClick={() => dialog.current?.close()}
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </header>
  )
}
