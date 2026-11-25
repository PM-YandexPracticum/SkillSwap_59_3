import type { ReactNode } from 'react';
import styles from './SkillTag.module.css';

export interface SkillTagProps {
  /** Содержимое тега — обычно просто название навыка */
  children: ReactNode;
  /** Категория навыка (skill.category) — определяет цвет фона */
  category: string;
  /** Дополнительный класс извне (модификаторы размеров, обводка и т. п.) */
  className?: string;
}

const CATEGORY_CLASS: Record<string, string> = {
  business: styles.business,
  languages: styles.languages,
  home: styles.home,
  creative: styles.creative,
  education: styles.education,
  health: styles.health,
  more: styles.more,
};

export function SkillTag({ children, category, className }: SkillTagProps) {
  const categoryClass = CATEGORY_CLASS[category] ?? styles.more;
  const classNames = [styles.tag, categoryClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classNames}>
      <span className={styles.text}>{children}</span>
    </div>
  );
}
