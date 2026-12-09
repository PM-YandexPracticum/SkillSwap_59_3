import { validProfile, type ProfileDraft } from '../registrationDraft'
import { Logo } from '@/shared/ui/Logo'
import { CloseIcon } from '@/shared/ui/Button/CloseIcon'
import { StepIndicator } from '@/shared/ui/StepIndicator'
import { AvatarUpload } from '@/shared/ui/AvatarUpload'
import Input from '@/shared/ui/Input'
import { DateField } from '@/shared/ui/DateField'
import { SelectField } from '@/shared/ui/SelectField'
import { CityCombobox } from '@/shared/ui/CityCombobox'
import { SkillMultiSelect } from '@/shared/ui/SkillMultiSelect'
import { Button } from '@/shared/ui/Button'
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'
import illustration from './profile-illustration.png'
import { useEffect, useState } from 'react'
import { loadSkillCategories, type SkillCategory } from '@/entities/skillCategory'
import styles from './RegistrationProfileStep.module.css'
import { RemovableChip } from '@/shared/ui/RemovableChip'

const genders = [
  { value: 'not_specified', label: 'Не указан' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
]

type Props = {
  data: ProfileDraft
  cities: readonly string[]
  onChange: (data: ProfileDraft) => void
  onClose?: () => void
  onBack?: () => void
  onContinue?: () => void
}

export function RegistrationProfileStep({
  data,
  cities,
  onChange,
  onClose,
  onBack,
  onContinue,
}: Props) {
  const [categoriesData, setCategoriesData] = useState<SkillCategory[]>([])
  const [categoriesError, setCategoriesError] = useState('')

  useEffect(() => {
    loadSkillCategories()
      .then(setCategoriesData)
      .catch(() => {
        setCategoriesError('Не удалось загрузить категории навыков')
      })
  }, [])

  const { gender, categories: selectedCategories, skills: selectedSkills } = data

  const categoryOptions = categoriesData.map((category) => ({
    value: category.id,
    label: category.name,
  }))

  const subcategoryToCategory = new Map<string, string>()

  categoriesData.forEach((category) => {
    category.subcategories.forEach((subcategory) => {
      subcategoryToCategory.set(subcategory.id, category.id)
    })
  })

  const availableSkills = categoriesData
    .filter(
      (category) => selectedCategories.length === 0 || selectedCategories.includes(category.id),
    )
    .flatMap((category) =>
      category.subcategories.map((subcategory) => ({
        value: subcategory.id,
        label: subcategory.name,
      })),
    )

  function changeCategories(next: string[]) {
    const availableSubcategoryIds = categoriesData
      .filter((category) => next.includes(category.id))
      .flatMap((category) => category.subcategories.map((subcategory) => subcategory.id))

    onChange({
      ...data,
      categories: next,
      skills: selectedSkills.filter((id) => availableSubcategoryIds.includes(id)),
    })
  }

  function changeSkills(nextSkills: string[]) {
    const categoriesFromSkills = nextSkills
      .map((skillId) => subcategoryToCategory.get(skillId))
      .filter((categoryId): categoryId is string => Boolean(categoryId))

    const nextCategories = [...new Set([...selectedCategories, ...categoriesFromSkills])]

    onChange({
      ...data,
      categories: nextCategories,
      skills: nextSkills,
    })
  }

  return (
    <main className={styles.page}>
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
      <div className={styles.content}>
        <StepIndicator currentStep={2} />
        <div className={styles.panels}>
          <form
            className={styles.formPanel}
            onSubmit={(event) => {
              event.preventDefault()
              if (validProfile(data, cities)) onContinue?.()
            }}
          >
            <div className={styles.avatar}>
              <AvatarUpload
                value={data.avatar}
                onChange={(avatar) => onChange({ ...data, avatar })}
              />
            </div>
            <div className={styles.fields}>
              <Input
                label="Имя"
                name="name"
                placeholder="Введите ваше имя"
                value={data.name}
                onChange={(event) => onChange({ ...data, name: event.target.value })}
              />
              <div className={styles.dateGender}>
                <DateField
                  value={data.birthDate}
                  onChange={(birthDate) => onChange({ ...data, birthDate })}
                />
                <SelectField
                  label="Пол"
                  name="gender"
                  options={genders}
                  value={gender}
                  onChange={(gender) => onChange({ ...data, gender })}
                />
              </div>
              <CityCombobox
                cities={cities}
                value={data.city}
                onChange={(city) => onChange({ ...data, city })}
              />
              {categoriesError && <p>{categoriesError}</p>}
              <SkillMultiSelect
                label="Категория навыка, которому хотите научиться"
                placeholder="Выберите категорию"
                options={categoryOptions}
                value={selectedCategories}
                onChange={changeCategories}
                disabled={categoriesData.length === 0}
              />
              <SkillMultiSelect
                label="Подкатегория навыка, которому хотите научиться"
                placeholder="Выберите подкатегорию"
                options={availableSkills}
                value={selectedSkills}
                onChange={changeSkills}
                disabled={categoriesData.length === 0}
              />
              {selectedSkills.length > 0 && (
                <div className={styles.chips}>
                  {availableSkills
                    .filter((item) => selectedSkills.includes(item.value))
                    .map((item) => (
                      <RemovableChip
                        key={item.value}
                        label={item.label}
                        onRemove={() =>
                          changeSkills(selectedSkills.filter((value) => value !== item.value))
                        }
                      />
                    ))}
                </div>
              )}
            </div>
            <div className={styles.actions}>
              <Button className="outline" onClick={onBack}>
                Назад
              </Button>
              <Button className="filled" type="submit" disabled={!validProfile(data, cities)}>
                Продолжить
              </Button>
            </div>
          </form>
          <section className={styles.messagePanel}>
            <IllustratedMessage
              image={illustration}
              imageAlt="Иллюстрация человека"
              title="Расскажите немного о себе"
              description="Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена"
            />
          </section>
        </div>
      </div>
    </main>
  )
}
