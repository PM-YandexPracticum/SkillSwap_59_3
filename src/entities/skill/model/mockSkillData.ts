export interface SkillSubcategory {
  id: string
  name: string
}

export interface SkillCategory {
  id: string
  name: string
  subcategories: SkillSubcategory[]
}

export const mockSkillData: { categories: SkillCategory[] } = {
  categories: [
    {
      id: 'business',
      name: 'Бизнес и карьера',
      subcategories: [
        { id: 'team-management', name: 'Управление командой' },
        { id: 'marketing', name: 'Маркетинг и реклама' },
        { id: 'sales', name: 'Продажи и переговоры' },
        { id: 'personal-brand', name: 'Личный бренд' },
        { id: 'resume', name: 'Резюме и собеседование' },
        { id: 'time-management', name: 'Тайм-менеджмент' },
        { id: 'project-management', name: 'Проектное управление' },
        { id: 'entrepreneurship', name: 'Предпринимательство' },
      ],
    },
    {
      id: 'creativity',
      name: 'Творчество и искусство',
      subcategories: [
        { id: 'drawing', name: 'Рисование и иллюстрация' },
        { id: 'photography', name: 'Фотография' },
        { id: 'video-editing', name: 'Видеомонтаж' },
        { id: 'music', name: 'Музыка и звук' },
        { id: 'acting', name: 'Актёрское мастерство' },
        { id: 'creative-writing', name: 'Креативное письмо' },
        { id: 'art-therapy', name: 'Арт-терапия' },
        { id: 'decor-diy', name: 'Декор и DIY' },
      ],
    },
    {
      id: 'languages',
      name: 'Иностранные языки',
      subcategories: [
        { id: 'english', name: 'Английский' },
        { id: 'french', name: 'Французский' },
        { id: 'spanish', name: 'Испанский' },
        { id: 'german', name: 'Немецкий' },
        { id: 'chinese', name: 'Китайский' },
        { id: 'japanese', name: 'Японский' },
        { id: 'language-exams', name: 'Подготовка к экзаменам (IELTS, TOEFL)' },
      ],
    },
    {
      id: 'education',
      name: 'Образование и развитие',
      subcategories: [
        { id: 'personal-development', name: 'Личностное развитие' },
        { id: 'learning-skills', name: 'Навыки обучения' },
        { id: 'cognitive-techniques', name: 'Когнитивные техники' },
        { id: 'speed-reading', name: 'Скорочтение' },
        { id: 'teaching-skills', name: 'Навыки преподавания' },
        { id: 'coaching', name: 'Коучинг' },
      ],
    },
    {
      id: 'home',
      name: 'Дом и уют',
      subcategories: [
        { id: 'cleaning', name: 'Уборка и организация' },
        { id: 'home-finance', name: 'Домашние финансы' },
        { id: 'cooking', name: 'Приготовление еды' },
        { id: 'houseplants', name: 'Домашние растения' },
        { id: 'repairs', name: 'Ремонт' },
        { id: 'storage', name: 'Хранение вещей' },
      ],
    },
    {
      id: 'health',
      name: 'Здоровье и лайфстайл',
      subcategories: [
        { id: 'yoga-meditation', name: 'Йога и медитация' },
        { id: 'nutrition', name: 'Питание и ЗОЖ' },
        { id: 'mental-health', name: 'Ментальное здоровье' },
        { id: 'mindfulness', name: 'Осознанность' },
        { id: 'fitness', name: 'Физические тренировки' },
        { id: 'sleep', name: 'Сон и восстановление' },
        { id: 'work-life-balance', name: 'Баланс жизни и работы' },
      ],
    },
  ],
}
