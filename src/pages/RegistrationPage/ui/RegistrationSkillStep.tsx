import { useMemo, useState } from 'react'
import { Logo } from '@/shared/ui/Logo'
import { RemovableChip } from '@/shared/ui/RemovableChip'
import { StepIndicator } from '@/shared/ui/StepIndicator'
import Input from '@/shared/ui/Input'
import {
  SkillMultiSelect,
  type SkillMultiSelectOption,
} from '@/shared/ui/SkillMultiSelect'
import { Textarea } from '@/shared/ui/Textarea'
import { SkillImageUpload } from '@/shared/ui/SkillImageUpload'
import { Button } from '@/shared/ui/Button'
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'
import { mockSkillData } from '@/widgets/FiltersBar/model/mockSkillData'
import skillIllustration from './SkillStep.svg'
import styles from './RegistrationSkillStep.module.css'

/** Данные шага, передаваемые следующему шагу регистрации */
export interface RegistrationSkillStepPayload {
  skillName: string
  categoryIds: string[]
  subcategoryIds: string[]
  description: string
  images: File[]
}

export interface RegistrationSkillStepProps {
  /** Переход к предыдущему шагу регистрации */
  onBack?: () => void
  /** Переход к следующему шагу: получает данные, собранные на этом шаге */
  onNext?: (payload: RegistrationSkillStepPayload) => void
  /** Закрытие окна регистрации */
  onClose?: () => void
}

export function RegistrationSkillStep({
  onBack,
  onNext,
  onClose,
}: RegistrationSkillStepProps) {
  const [skillName, setSkillName] = useState('')
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([])
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<string[]>([])
  const [description, setDescription] = useState('')
  const [images, setImages] = useState<File[]>([])

  const categoryOptions = useMemo<SkillMultiSelectOption[]>(
    () => mockSkillData.categories.map((category) => ({
      value: category.id,
      label: category.name,
    })),
    [],
  )

  const subcategoryOptions = useMemo<SkillMultiSelectOption[]>(
    () => mockSkillData.categories.flatMap((category) =>
      category.subcategories.map((subcategory) => ({
        value: subcategory.id,
        label: subcategory.name,
      })),
    ),
    [],
  )

  const subcategoryToCategory = useMemo(() => {
    const map = new Map<string, string>()
    mockSkillData.categories.forEach((category) => {
      category.subcategories.forEach((subcategory) => {
        map.set(subcategory.id, category.id)
      })
    })
    return map
  }, [])

  const selectedSubcategories = useMemo(
    () => subcategoryOptions.filter(
      (option) => selectedSubcategoryIds.includes(option.value),
    ),
    [subcategoryOptions, selectedSubcategoryIds],
  )

  function handleCategoriesChange(nextIds: string[]) {
    setSelectedCategoryIds(nextIds)

    const categoriesToKeep = new Set(nextIds)
    setSelectedSubcategoryIds((prev) => prev.filter((id) => {
      const categoryId = subcategoryToCategory.get(id)
      return categoryId !== undefined && categoriesToKeep.has(categoryId)
    }))
  }

  function handleSubcategoriesChange(nextIds: string[]) {
    setSelectedSubcategoryIds(nextIds)

    setSelectedCategoryIds((prev) => {
      const merged = new Set(prev)
      nextIds.forEach((id) => {
        const categoryId = subcategoryToCategory.get(id)
        if (categoryId) merged.add(categoryId)
      })
      return [...merged]
    })
  }

  function removeSubcategory(id: string) {
    setSelectedSubcategoryIds((prev) => prev.filter((item) => item !== id))
  }

  function handleSubmit() {
    onNext?.({
      skillName,
      categoryIds: selectedCategoryIds,
      subcategoryIds: selectedSubcategoryIds,
      description,
      images,
    })
  }

  return (
    <div className={styles.step}>
      <header className={styles.header}>
        <Logo />
        <RemovableChip label="Закрыть" onRemove={onClose} />
      </header>

      <StepIndicator currentStep={3} />

      <div className={styles.body}>
        <form
          className={styles.formCard}
          onSubmit={(event) => {
            event.preventDefault()
            handleSubmit()
          }}
        >
          <Input
            label="Название навыка"
            placeholder="Введите название вашего навыка"
            name="skillName"
            value={skillName}
            onChange={(event) => setSkillName(event.target.value)}
          />

          <div className={styles.field}>
            <SkillMultiSelect
              label="Категория навыка"
              placeholder="Введите категорию навыка"
              options={categoryOptions}
              value={selectedCategoryIds}
              onChange={handleCategoriesChange}
            />
          </div>

          <div className={styles.field}>
            <SkillMultiSelect
              label="Подкатегория навыка"
              placeholder="Введите подкатегорию навыка"
              options={subcategoryOptions}
              value={selectedSubcategoryIds}
              onChange={handleSubcategoriesChange}
            />

            {selectedSubcategories.length > 0 && (
              <div className={styles.subcategories}>
                {selectedSubcategories.map((subcategory) => (
                  <RemovableChip
                    key={subcategory.value}
                    label={subcategory.label}
                    onRemove={() => removeSubcategory(subcategory.value)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className={styles.field}>
            <Textarea
              label="Описание"
              placeholder="Коротко опишите, чему можете научить"
              onChange={setDescription}
            />
          </div>

          <div className={styles.field}>
            <SkillImageUpload onChange={setImages} />
          </div>

          <div className={styles.buttons}>
            <Button className="outline" onClick={onBack}>
              Назад
            </Button>
            <Button className="filled" type="submit">
              Продолжить
            </Button>
          </div>
        </form>

        <aside className={styles.infoCard}>
          <IllustratedMessage
            image={skillIllustration}
            imageAlt="Иллюстрация: обмен навыками"
            title="Укажите, чем вы готовы поделиться"
            description="Так другие люди смогут увидеть ваши предложения и предложить вам обмен!"
          />
        </aside>
      </div>
    </div>
  )
}
