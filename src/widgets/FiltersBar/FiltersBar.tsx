import { Radio } from '@/shared/ui/Radio'
import { Checkbox } from '@/shared/ui/Checkbox'
import { mockSkillData } from '../../entities/skill/model/mockSkillData'
import { SkillFilters } from './ui/SkillFilters'
import styles from './FiltersBar.module.css'

const FILTERS_COUNT = 2

const cities = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань']

export function FiltersBar() {
  return (
    <aside className={styles.root} aria-label="Фильтры каталога">
      <div className={styles.header}>
        <h2 className={styles.title}>Фильтры ({FILTERS_COUNT})</h2>
        <button type="button" className={styles.action}>
          Сбросить
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className={styles.options} role="group" aria-label="Тип навыка">
        <Radio name="skill-type" value="all" label="Всё" defaultChecked />
        <Radio name="skill-type" value="learn" label="Хочу научиться" />
        <Radio name="skill-type" value="teach" label="Могу научить" />
      </div>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Навыки</h3>
        <SkillFilters categories={mockSkillData.categories} />
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Пол автора</h3>
        <div className={styles.options} role="group" aria-label="Пол автора">
          <Radio name="author-gender" value="all" label="Не имеет значения" defaultChecked />
          <Radio name="author-gender" value="male" label="Мужской" />
          <Radio name="author-gender" value="female" label="Женский" />
        </div>
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Город</h3>
        <div className={styles.cities}>
          {cities.map((city) => (
            <Checkbox key={city} name="city" label={city} />
          ))}
          <button type="button" className={styles.action}>
            Все города
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 9L12 16L19 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </section>
    </aside>
  )
}
