import logoIcon from './logo-icon.svg'
import styles from './Logo.module.css'

export function Logo() {
  return (
    <span className={styles.logo}>
      <img className={styles.icon} src={logoIcon} alt="SkillSwap" />
      <span>SkillSwap</span>
    </span>
  )
}
