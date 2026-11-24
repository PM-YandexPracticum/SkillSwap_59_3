import React from 'react'
import styles from './RemovableChip.module.css'

export interface RemovableChipProps {
  label: string
  onRemove?: () => void
}

export const RemovableChip: React.FC<RemovableChipProps> = ({ label, onRemove }) => {
  return (
    <div className={styles.activeFilterChip}>
      <span className={styles.activeFilterChipText}>{label}</span>
      <button
        type="button"
        className={styles.activeFilterRemoveButton}
        onClick={onRemove}
        aria-label={`Удалить фильтр ${label}`}
      >
        <svg
          width="11"
          height="11"
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.0763 1.59099L1.59099 10.0763C1.30108 10.3662 0.820244 10.3662 0.53033 10.0763C0.240416 9.78636 0.240416 9.30553 0.53033 9.01561L9.01561 0.530332C9.30553 0.240418 9.78636 0.240418 10.0763 0.530332C10.3662 0.820245 10.3662 1.30108 10.0763 1.59099Z"
            fill="#253017"
          />
          <path
            d="M10.0763 10.0763C9.78636 10.3662 9.30553 10.3662 9.01561 10.0763L0.53033 1.591C0.240416 1.30109 0.240416 0.820253 0.53033 0.530339C0.820244 0.240425 1.30108 0.240425 1.59099 0.530339L10.0763 9.01562C10.3662 9.30554 10.3662 9.78637 10.0763 10.0763Z"
            fill="#253017"
          />
        </svg>
      </button>
    </div>
  )
}
