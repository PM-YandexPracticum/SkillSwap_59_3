import { validAccount, type AccountDraft } from '../../registrationDraft'
import { Logo } from '@/shared/ui/Logo'
import { Button } from '@/shared/ui/Button'
import { CloseIcon } from '@/shared/ui/Button/CloseIcon'
import { StepIndicator } from '@/shared/ui/StepIndicator'
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'
import Input from '@/shared/ui/Input'
import PasswordInput from '@/shared/ui/PasswordInput'
import styles from './RegistrationAccountStep.module.css'

import illustration from './illustration.svg'
import googleIcon from './google.svg'
import appleIcon from './apple.svg'

interface RegistrationAccountStepProps {
  data: AccountDraft
  onChange: (data: AccountDraft) => void
  onContinue: () => void
  onClose: () => void
  error?: string
}

export function RegistrationAccountStep({
  data,
  onChange,
  onContinue,
  onClose,
  error,
}: RegistrationAccountStepProps) {
  const { password } = data

  return (
    <div className={styles.page}>
      {/* === Шапка === */}
      <header className={styles.header}>
        <Logo />
        <Button
  className="tertiary closeButton"
  iconRight={<CloseIcon />}
  onClick={onClose}
  aria-label="Закрыть регистрацию"
>
  Закрыть
</Button>
      </header>

      {/* === Индикатор шагов === */}
      <div className={styles.stepIndicatorWrapper}>
        <StepIndicator currentStep={1} />
      </div>

      {/* === Контент: две колонки === */}
      <div className={styles.content}>
        <div className={styles.formCard}>
          <div className={styles.form}>
            <div className={styles.socialButtons}>
              <Button
                className="outline"
                style={{ width: '100%' }}
                icon={<img src={googleIcon} alt="" width={24} height={24} />}
              >
                Продолжить с Google
              </Button>
              <Button
                className="outline"
                style={{ width: '100%' }}
                icon={<img src={appleIcon} className={styles.appleIcon} alt="" width={24} height={24} />}
              >
                Продолжить с Apple
              </Button>
            </div>

            <div className={styles.divider}>
              <span>или</span>
            </div>

            <div className={styles.inputs}>
              <Input
                label="Email"
                type="email"
                placeholder="Введите email"
                name="email"
                value={data.email}
                onChange={(e) => onChange({ ...data, email: e.target.value })}
                error={error}
              />

              <PasswordInput
                label="Пароль"
                placeholder="Придумайте надёжный пароль"
                name="password"
                value={password}
                onChange={(e) => onChange({ ...data, password: e.target.value })}
              />

              <p
                className={`${styles.hint} ${password.length === 0 ? styles.hintHidden : ''}`}
                aria-hidden={password.length === 0}
              >
                Пароль должен содержать не менее 8 знаков
              </p>
            </div>
          </div>

          <div className={styles.buttonsBlock}>
            <Button
              className="filled"
              style={{ width: '100%' }}
              disabled={!validAccount(data)}
              onClick={onContinue}
            >
              Продолжить
            </Button>

            <p className={styles.loginLink}>
              <a href="/login">Уже есть аккаунт? Войти</a>
            </p>
          </div>
        </div>

        <div className={styles.illustrationCard}>
          <IllustratedMessage
            image={illustration}
            imageAlt="Лампочка"
            title="Добро пожаловать в SkillSwap!"
            description="Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми"
          />
        </div>
      </div>
    </div>
  )
}