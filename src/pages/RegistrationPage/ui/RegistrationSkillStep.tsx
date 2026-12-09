import { useMemo, useState, useEffect } from 'react'
import { validSkill, type SkillDraft } from '../registrationDraft'
import { Logo } from '@/shared/ui/Logo'
import { CloseIcon } from '@/shared/ui/Button/CloseIcon'
import { StepIndicator } from '@/shared/ui/StepIndicator'
import Input from '@/shared/ui/Input'
import { SkillMultiSelect, type SkillMultiSelectOption } from '@/shared/ui/SkillMultiSelect'
import { Textarea } from '@/shared/ui/Textarea'
import { SkillImageUpload } from '@/shared/ui/SkillImageUpload'
import { Button } from '@/shared/ui/Button'
import { IllustratedMessage } from '@/shared/ui/IllustratedMessage'
import { loadSkillCategories, type SkillCategory } from '@/entities/skillCategory'
import { SkillOfferPreviewModal } from './SkillOfferPreviewModal'
import skillIllustration from './SkillStep.svg'
import styles from './RegistrationSkillStep.module.css'
import { RemovableChip } from '@/shared/ui/RemovableChip'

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
  const {
    skillName,
    categoryIds: selectedCategoryIds,
    subcategoryIds: selectedSubcategoryIds,
    description,
    images,
  } = data
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const [categoriesData, setCategoriesData] = useState<SkillCategory[]>([])
  const [categoriesError, setCategoriesError] = useState('')

  useEffect(() => {
    loadSkillCategories()
      .then(setCategoriesData)
      .catch(() => {
        setCategoriesError('Не удалось загрузить категории навыков')
      })
  }, [])

  const categoryOptions = useMemo<SkillMultiSelectOption[]>(
    () =>
      categoriesData.map((category) => ({
        value: category.id,
        label: category.name,
      })),
    [categoriesData],
  )

  const subcategoryOptions = useMemo<SkillMultiSelectOption[]>(
    () =>
      categoriesData
        .filter(
          (category) =>
            selectedCategoryIds.length === 0 || selectedCategoryIds.includes(category.id),
        )
        .flatMap((category) =>
          category.subcategories.map((subcategory) => ({
            value: subcategory.id,
            label: subcategory.name,
          })),
        ),
    [categoriesData, selectedCategoryIds],
  )

  const subcategoryToCategory = useMemo(() => {
    const map = new Map<string, string>()

    categoriesData.forEach((category) => {
      category.subcategories.forEach((subcategory) => {
        map.set(subcategory.id, category.id)
      })
    })

    return map
  }, [categoriesData])

  const selectedSubcategories = useMemo(
    () => subcategoryOptions.filter((option) => selectedSubcategoryIds.includes(option.value)),
    [subcategoryOptions, selectedSubcategoryIds],
  )

  function handleCategoriesChange(nextIds: string[]) {
    // Находим именно новую категорию, которую выбрал пользователь
    const nextCategoryId = nextIds.find((id) => !selectedCategoryIds.includes(id)) ?? nextIds[0]

    const currentSubcategoryId = selectedSubcategoryIds[0]

    const currentSubcategoryCategoryId = currentSubcategoryId
      ? subcategoryToCategory.get(currentSubcategoryId)
      : undefined

    const nextSubcategoryIds =
      nextCategoryId && nextCategoryId === currentSubcategoryCategoryId
        ? [currentSubcategoryId]
        : []

    onChange({
      ...data,
      categoryIds: nextCategoryId ? [nextCategoryId] : [],
      subcategoryIds: nextSubcategoryIds,
    })
    // const nextCategoryId = nextIds[0]

    // const currentSubcategoryId = selectedSubcategoryIds[0]
    // const currentSubcategoryCategoryId = currentSubcategoryId
    //   ? subcategoryToCategory.get(currentSubcategoryId)
    //   : undefined

    // const nextSubcategoryIds =
    //   nextCategoryId && nextCategoryId === currentSubcategoryCategoryId
    //     ? [currentSubcategoryId]
    //     : []

    // onChange({
    //   ...data,
    //   categoryIds: nextCategoryId ? [nextCategoryId] : [],
    //   subcategoryIds: nextSubcategoryIds,
    // })
  }

  function handleSubcategoriesChange(nextIds: string[]) {
    const nextSubcategoryId =
      nextIds.find((id) => !selectedSubcategoryIds.includes(id)) ?? nextIds[0]

    if (!nextSubcategoryId) {
      onChange({
        ...data,
        subcategoryIds: [],
      })
      return
    }

    const categoryId = subcategoryToCategory.get(nextSubcategoryId)

    if (!categoryId) return

    onChange({
      ...data,
      categoryIds: [categoryId],
      subcategoryIds: [nextSubcategoryId],
    })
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
        <Button
  className="tertiary closeButton"
  iconRight={<CloseIcon />}
  onClick={onClose}
  aria-label="Закрыть регистрацию"
>
  Закрыть
</Button>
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
              disabled={categoriesData.length === 0}
            />
          </div>

          {categoriesError && <p>{categoriesError}</p>}
          <div className={styles.field}>
            <SkillMultiSelect
              label="Подкатегория навыка"
              placeholder="Введите подкатегорию навыка"
              options={subcategoryOptions}
              value={selectedSubcategoryIds}
              onChange={handleSubcategoriesChange}
              disabled={categoriesData.length === 0}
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
              <RemovableChip
                key={`${file.name}-${index}`}
                label={file.name}
                onRemove={() => onChange({ ...data, images: images.filter((_, i) => i !== index) })}
              />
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
          categoriesData={categoriesData}
          onEdit={() => setIsPreviewOpen(false)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  )
}
