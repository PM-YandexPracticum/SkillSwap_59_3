import { forwardRef, useId } from 'react'
import type { ComponentPropsWithoutRef, FormEventHandler } from 'react'
import searchIcon from '@/shared/assets/search.svg'
import styles from './SearchInput.module.css'

type SearchInputProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'onChange' | 'onSubmit'> & {
  onChange?: (value: string) => void
  onSubmit: FormEventHandler<HTMLFormElement>
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { value, defaultValue, onChange, onSubmit, id, name = 'search', placeholder = 'Искать навык', ...props },
  ref
) {
  const generatedId = useId()

  return (
    <form className={styles.search} role="search" onSubmit={onSubmit}>
      <button className={styles.submit} type="submit" aria-label="Найти навык">
        <img src={searchIcon} alt="" aria-hidden="true" />
      </button>
      <input
        aria-label="Поиск навыков"
        {...props}
        ref={ref}
        id={id ?? generatedId}
        name={name}
        type="search"
        placeholder={placeholder}
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        onChange={event => onChange?.(event.target.value)}
      />
    </form>
  )
})
