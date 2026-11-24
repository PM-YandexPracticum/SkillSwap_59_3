import React from 'react';
import { RemovableChip } from '../../../shared/ui/RemovableChip/RemovableChip';
import styles from './ActiveFilters.module.css';

export interface ActiveFilter {
  id: string;
  label: string;
}

interface ActiveFiltersProps {
  filters: ActiveFilter[];
  onRemove?: (id: string) => void;
}

export const ActiveFilters: React.FC<ActiveFiltersProps> = ({ filters, onRemove }) => {
  if (filters.length === 0) {
    return null;
  }

  return (
    <div className={styles.activeFilterList}>
      {filters.map((filter) => (
        <RemovableChip
          key={filter.id}
          label={filter.label}
          onRemove={() => onRemove?.(filter.id)}
        />
      ))}
    </div>
  );
};
