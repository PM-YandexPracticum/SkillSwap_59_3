import { useState } from 'react'
import { Logo } from '@/shared/ui/Logo'
import { RemovableChip } from '@/shared/ui/RemovableChip'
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
import styles from './RegistrationProfileStep.module.css'

const cities = ['Санкт-Петербург', 'Самара', 'Саратов', 'Москва', 'Казань', 'Екатеринбург', 'Нижний Новгород']
const genders = [
  { value: '', label: 'Не указан' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
]
const categories = [
  { value: 'business', label: 'Бизнес и карьера' },
  { value: 'creativity', label: 'Творчество и искусство' },
  { value: 'languages', label: 'Иностранные языки' },
  { value: 'education', label: 'Образование и развитие' },
  { value: 'health', label: 'Здоровье и лайфстайл' },
  { value: 'home', label: 'Дом и уют' },
]
const subcategories = [
  { value: 'crochet', label: 'Вязание крючком', category: 'creativity' },
  { value: 'drawing', label: 'Рисование', category: 'creativity' },
  { value: 'english', label: 'Английский', category: 'languages' },
  { value: 'german', label: 'Немецкий', category: 'languages' },
  { value: 'management', label: 'Управление командой', category: 'business' },
  { value: 'math', label: 'Математика', category: 'education' },
  { value: 'yoga', label: 'Йога', category: 'health' },
  { value: 'cooking', label: 'Кулинария', category: 'home' },
]

type Props = {
  onClose?: () => void
  onBack?: () => void
  onContinue?: () => void
}

export function RegistrationProfileStep({ onClose, onBack, onContinue }: Props) {
  const [gender, setGender] = useState('')
  const [selectedCategories, setSelectedCategories] = useState(['creativity', 'languages'])
  const [selectedSkills, setSelectedSkills] = useState(['crochet', 'english'])
  const availableSkills = subcategories.filter((item) => selectedCategories.includes(item.category))

  function changeCategories(next: string[]) {
    setSelectedCategories(next)
    setSelectedSkills((previous) => previous.filter((value) =>
      subcategories.some((item) => item.value === value && next.includes(item.category)),
    ))
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Logo />
        <RemovableChip label="Закрыть" onRemove={onClose} />
      </header>
      <div className={styles.content}>
        <StepIndicator currentStep={2} />
        <div className={styles.panels}>
          <form className={styles.formPanel} onSubmit={(event) => {
            event.preventDefault()
            onContinue?.()
          }}>
            <div className={styles.avatar}><AvatarUpload /></div>
            <div className={styles.fields}>
              <Input label="Имя" name="name" placeholder="Введите ваше имя" />
              <div className={styles.dateGender}>
                <DateField />
                <SelectField label="Пол" name="gender" options={genders} value={gender} onChange={setGender} />
              </div>
              <CityCombobox cities={cities} />
              <SkillMultiSelect label="Категория навыка, которому хотите научиться" placeholder="Выберите категорию" options={categories} value={selectedCategories} onChange={changeCategories} />
              <SkillMultiSelect label="Подкатегория навыка, которому хотите научиться" placeholder="Выберите подкатегорию" options={availableSkills} value={selectedSkills} onChange={setSelectedSkills} />
              {selectedSkills.length > 0 && (
                <div className={styles.chips}>
                  {availableSkills.filter((item) => selectedSkills.includes(item.value)).map((item) => (
                    <RemovableChip key={item.value} label={item.label} onRemove={() => setSelectedSkills((previous) => previous.filter((value) => value !== item.value))} />
                  ))}
                </div>
              )}
            </div>
            <div className={styles.actions}>
              <Button className="outline" onClick={onBack}>Назад</Button>
              <Button className="filled" type="submit">Продолжить</Button>
            </div>
          </form>
          <section className={styles.messagePanel}>
            <IllustratedMessage image={illustration} imageAlt="Иллюстрация человека" title="Расскажите немного о себе" description="Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена" />
          </section>
        </div>
      </div>
    </main>
  )
}
