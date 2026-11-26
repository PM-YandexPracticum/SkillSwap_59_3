import type { ReactNode } from 'react';
import styles from './IllustratedMessage.module.css';

export interface IllustratedMessageProps {
  /** Изображение (url импортированного svg) */
  image: string;
  /** Альтернативное описание изображения */
  imageAlt: string;
  /** Заголовок сообщения */
  title: string;
  /** Текст описания */
  description: string;
  /** Кнопки действий — рендерятся внизу в один ряд */
  actions?: ReactNode;
}

export function IllustratedMessage({
  image,
  imageAlt,
  title,
  description,
  actions,
}: IllustratedMessageProps) {
  return (
    <div className={styles.message}>
      <img className={styles.image} src={image} alt={imageAlt} />
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
