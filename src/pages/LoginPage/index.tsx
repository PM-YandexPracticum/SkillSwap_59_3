import { useState, type FormEvent } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '@/store'
import { login, clearAuthError } from '@/features/auth/model/authSlice'
import { Logo } from '@/shared/ui/Logo'
import { RemovableChip } from '@/shared/ui/RemovableChip'
import { Button, ButtonLink } from '@/shared/ui/Button'
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'
import Input from '@/shared/ui/Input'
import PasswordInput from '@/shared/ui/PasswordInput'
import bulbIllustration from '@/shared/assets/bulb.svg'
import styles from './LoginPage.module.css'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24">
      <path
        fill="#4285F4"
        d="M23 12.2c0-.7-.1-1.4-.2-2.1H12v4h6.2a5.3 5.3 0 0 1-2.3 3.5v2.6h3.7c2.2-2 3.4-4.8 3.4-8Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A12 12 0 0 0 12 24Z"
      />
      <path fill="#FBBC05" d="M5.6 14.7a7.2 7.2 0 0 1 0-5.4v-3H1.8a12 12 0 0 0 0 11.4l3.8-3Z" />
      <path
        fill="#EA4335"
        d="M12 4.8c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.2 11.2 0 0 0 12 0 12 12 0 0 0 1.8 6.3l3.8 3C6.5 6.8 9 4.8 12 4.8Z"
      />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24">
      <path
        fill="currentColor"
        d="M17.1 12.8c0-2.5 2-3.7 2.1-3.8a4.6 4.6 0 0 0-3.6-1.9c-1.5-.2-2.9.9-3.7.9-.8 0-2-.9-3.2-.9a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.5 1.3 9.9.9 1.2 1.9 2.5 3.2 2.5 1.3-.1 1.8-.8 3.4-.8 1.6 0 2.1.8 3.5.8 1.4 0 2.3-1.2 3.2-2.5a11 11 0 0 0 1.5-3 4.3 4.3 0 0 1-3.6-3.7ZM14.7 5.5A4.4 4.4 0 0 0 15.7 2a4.6 4.6 0 0 0-3 1.5 4.1 4.1 0 0 0-1 3.2 3.8 3.8 0 0 0 3-1.2Z"
      />
    </svg>
  )
}

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch<AppDispatch>()

  const { status, error } = useSelector((state: RootState) => state.auth)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const invalidCredentials =
    'Email или пароль введён неверно. Пожалуйста, проверьте правильность введённых данных'

  const isInvalidCredentials = error === invalidCredentials

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    try {
      await dispatch(login({ email, password })).unwrap()

      const state = location.state as {
        from?: {
          pathname?: string
          search?: string
          hash?: string
        }
      } | null

      const from = state?.from

      const redirectTo = from?.pathname
        ? `${from.pathname}${from.search ?? ''}${from.hash ?? ''}`
        : '/'

      navigate(redirectTo, { replace: true })
    } catch {
      // Ошибка уже сохранена в authSlice
    }
  }

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value)
    dispatch(clearAuthError())
  }

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value)
    dispatch(clearAuthError())
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Logo />
        <div
          onClick={() => navigate('/')}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              navigate('/')
            }
          }}
        >
          <RemovableChip label="Закрыть" />
        </div>
      </header>

      <section className={styles.content}>
        <h1 className={styles.title}>Вход</h1>

        <div className={styles.panels}>
          <section className={styles.formPanel}>
            <div className={styles.socialButtons}>
              <Button className="outline" icon={<GoogleIcon />}>
                Продолжить с Google
              </Button>

              <Button className="outline" icon={<AppleIcon />}>
                Продолжить с Apple
              </Button>
            </div>

            <div className={styles.separator}>
              <span>или</span>
            </div>

            <form className={styles.loginForm} onSubmit={handleSubmit}>
              <div className={styles.formFields}>
                <Input
                  label="Email"
                  name="email"
                  type="text"
                  placeholder="Введите email"
                  value={email}
                  onChange={handleEmailChange}
                  error={isInvalidCredentials ? ' ' : undefined}
                />

                <PasswordInput
                  label="Пароль"
                  name="password"
                  placeholder="Введите ваш пароль"
                  value={password}
                  onChange={handlePasswordChange}
                  error={isInvalidCredentials ? ' ' : undefined}
                />
              </div>

              {error && <p role="alert">{error}</p>}

              <Button className="filled" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Входим...' : 'Войти'}
              </Button>

              <p className={styles.registerText}>
                <ButtonLink to="/register">Зарегистрироваться</ButtonLink>
              </p>
            </form>
          </section>

          <section className={styles.messagePanel}>
            <IllustratedMessage
              image={bulbIllustration}
              imageAlt="Иллюстрация лампочки"
              title="С возвращением в SkillSwap!"
              description="Обменивайтесь знаниями и навыками с другими людьми"
            />
          </section>
        </div>
      </section>
    </main>
  )
}
