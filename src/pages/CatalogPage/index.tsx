// TODO: реализовать страницу CatalogPage
import { useState } from 'react';
import { ActiveFilters, ActiveFilter } from './ui/ActiveFilters';

const MOCK_FILTERS: ActiveFilter[] = [
  { id: '1', label: 'Хочу научиться' },
  { id: '2', label: 'Английский' },
  { id: '3', label: 'Бизнес и карьера' },
  
];

export default function CatalogPage() {
  const [filters, setFilters] = useState<ActiveFilter[]>(MOCK_FILTERS);

  const handleRemoveFilter = (id: string) => {
    setFilters((prev) => prev.filter((filter) => filter.id !== id))
  };

  return (
    <main>
      <h1>CatalogPage</h1>
      <ActiveFilters filters={filters} onRemove={handleRemoveFilter}/>
      <p>Страница в разработке</p>
    </main>
  )
}
