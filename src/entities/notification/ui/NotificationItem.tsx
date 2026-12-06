import React from 'react';
import styles from './NotificationItem.module.css';
import { Button } from '@/shared/ui/Button';

export interface NotificationItemProps {
  title: string;
  description: string;
  date: string;
  showAction?: boolean;
  icon?: React.ReactNode;
  onAction?: () => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  title,
  description,
  date,
  showAction = false,
  icon,
  onAction,
}) => {
  return (
    <div className={styles.notification}>
      {icon && <div className={styles.icon}>{icon}</div>}

      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.date}>{date}</span>
        </div>

        <p className={styles.description}>{description}</p>

        {showAction && (
          <Button className={styles.button} onClick={() => onAction?.()}>Перейти</Button>
        )}
      </div>
    </div>
  );
};