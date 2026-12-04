import { useMemo, useState } from 'react'
import { validSkill, type SkillDraft } from '../registrationDraft'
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
import { mockSkillData } from '@/entities/skill/model/mockSkillData'
import { SkillOfferPreviewModal } from './SkillOfferPreviewModal'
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
  data: SkillDraft
  onChange: (data: SkillDraft) => void
  /** Переход к предыдущему шагу регистрации */
  onBack?: () => void
  /** Переход к следующему шагу: получает данные, собранные на этом шаге */
  onNext?: (payload: RegistrationSkillStepPayload) => void
  /** Закрытие окна регистрации */
  onClose?: () => void
}

export function RegistrationSkillStep({
  data,
  onChange,
  onBack,
  onNext,
  onClose,
}: RegistrationSkillStepProps) {
  const { skillName, categoryIds: selectedCategoryIds, subcategoryIds: selectedSubcategoryIds, description, images } = data
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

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
    const categoriesToKeep = new Set(nextIds)
    onChange({ ...data, categoryIds: nextIds, subcategoryIds: selectedSubcategoryIds.filter((id) => {
      const categoryId = subcategoryToCategory.get(id)
      return categoryId !== undefined && categoriesToKeep.has(categoryId)
    }) })
  }

  function handleSubcategoriesChange(nextIds: string[]) {
    const merged = new Set(selectedCategoryIds)
      nextIds.forEach((id) => {
        const categoryId = subcategoryToCategory.get(id)
        if (categoryId) merged.add(categoryId)
      })
    onChange({ ...data, categoryIds: [...merged], subcategoryIds: nextIds })
  }

  function removeSubcategory(id: string) {
    onChange({ ...data, subcategoryIds: selectedSubcategoryIds.filter((item) => item !== id) })
  }

  function handleSubmit() {
    if (!validSkill(data)) return
    setIsPreviewOpen(true)
  }

  function handleConfirm() {
    onNext?.({
      skillName,
      categoryIds: selectedCategoryIds,
      subcategoryIds: selectedSubcategoryIds,
      description,
      images,
    })
    setIsPreviewOpen(false)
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
            onChange={(event) => onChange({ ...data, skillName: event.target.value })}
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
              value={description}
              onChange={(description) => onChange({ ...data, description })}
            />
          </div>

          <div className={styles.field}>
            <SkillImageUpload onChange={(images) => onChange({ ...data, images })} />
            {images.map((file, index) => (
              <RemovableChip key={`${file.name}-${index}`} label={file.name} onRemove={() => onChange({ ...data, images: images.filter((_, i) => i !== index) })} />
            ))}
          </div>

          <div className={styles.buttons}>
            <Button className="outline" onClick={onBack}>
              Назад
            </Button>
            <Button className="filled" type="submit" disabled={!validSkill(data)}>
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

      {isPreviewOpen && (
        <SkillOfferPreviewModal
          data={data}
          onEdit={() => setIsPreviewOpen(false)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  )
}
