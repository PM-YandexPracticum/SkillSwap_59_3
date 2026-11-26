import styles from './StepIndicator.module.css'

type StepIndicatorProps = {
  currentStep: 1 | 2 | 3
}

const steps = [1, 2, 3] as const

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className={styles.indicator}>
      <p className={styles.title} aria-live="polite">
        Шаг {currentStep} из {steps.length}
      </p>
      <div className={styles.steps} aria-hidden="true">
        {steps.map((step) => (
          <span
            key={step}
            className={step <= currentStep ? `${styles.step} ${styles.active}` : styles.step}
          />
        ))}
      </div>
    </div>
  )
}
