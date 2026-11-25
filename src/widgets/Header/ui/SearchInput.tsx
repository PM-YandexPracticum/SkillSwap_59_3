import type { FormEvent } from 'react'
import searchIcon from '@/shared/assets/search.svg'
import styles from './SearchInput.module.css'

type SearchInputProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function SearchInput({ value, onChange, onSubmit }: SearchInputProps) {
  return (
    <form className={styles.search} role="search" onSubmit={onSubmit}>
      <button className={styles.submit} type="submit" aria-label="Найти навык">
        <img src={searchIcon} alt="" aria-hidden="true" />
      </button>
      <input type="search" aria-label="Поиск навыков" placeholder="Искать навык" value={value} onChange={event => onChange(event.target.value)} />
    </form>
  )
}
