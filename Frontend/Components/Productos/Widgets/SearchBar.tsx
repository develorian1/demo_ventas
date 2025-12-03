"use client";

import React, { useState } from 'react';
import { Search, Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import styles from './SearchBar.module.css';

export interface FilterValues {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minStock?: number;
  maxStock?: number;
  status?: 'active' | 'inactive' | 'discontinued' | 'all';
}

interface SearchBarProps {
  onSearch?: (query: string) => void;
  onFilterChange?: (filters: FilterValues) => void;
  categories?: string[];
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  onFilterChange,
  categories = [],
  placeholder = "Buscar por nombre o SKU..." 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);
  const [filters, setFilters] = useState<FilterValues>({
    status: 'all',
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleFilterChange = (key: keyof FilterValues, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters: FilterValues = { status: 'all' };
    setFilters(clearedFilters);
    onFilterChange?.(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== undefined && value !== '' && value !== 'all'
  );

  return (
    <div className={styles.searchBarContainer}>
      {/* Search Row */}
      <div className={styles.searchRow}>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <div className={styles.searchInputWrapper}>
            <Search className={styles.searchIcon} size={20} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder={placeholder}
              value={searchQuery}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className={styles.searchButton}>
            Buscar
          </button>
        </form>

        {/* Filters Toggle */}
        <button
          type="button"
          className={`${styles.filtersToggle} ${isFiltersExpanded ? styles.filtersToggleActive : ''}`}
          onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
        >
          <Filter size={18} />
          <span>Filtros</span>
          {hasActiveFilters && <span className={styles.filtersBadge}>Activos</span>}
          {isFiltersExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            className={styles.clearFiltersButton}
            onClick={handleClearFilters}
            title="Limpiar filtros"
          >
            <X size={16} />
            Limpiar
          </button>
        )}
      </div>

      {/* Filters Panel */}
      {isFiltersExpanded && (
        <div className={styles.filtersPanel}>
          {/* Category Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Categoría</label>
            <select
              className={styles.filterSelect}
              value={filters.category || ''}
              onChange={(e) => handleFilterChange('category', e.target.value || undefined)}
            >
              <option value="">Todas las categorías</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Rango de Precio</label>
            <div className={styles.rangeInputs}>
              <input
                type="number"
                className={styles.rangeInput}
                placeholder="Mínimo"
                value={filters.minPrice || ''}
                onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
              />
              <span className={styles.rangeSeparator}>-</span>
              <input
                type="number"
                className={styles.rangeInput}
                placeholder="Máximo"
                value={filters.maxPrice || ''}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
          </div>

          {/* Stock Range */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Rango de Stock</label>
            <div className={styles.rangeInputs}>
              <input
                type="number"
                className={styles.rangeInput}
                placeholder="Mínimo"
                value={filters.minStock || ''}
                onChange={(e) => handleFilterChange('minStock', e.target.value ? Number(e.target.value) : undefined)}
              />
              <span className={styles.rangeSeparator}>-</span>
              <input
                type="number"
                className={styles.rangeInput}
                placeholder="Máximo"
                value={filters.maxStock || ''}
                onChange={(e) => handleFilterChange('maxStock', e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Estado</label>
            <select
              className={styles.filterSelect}
              value={filters.status || 'all'}
              onChange={(e) => handleFilterChange('status', e.target.value as FilterValues['status'])}
            >
              <option value="all">Todos</option>
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
              <option value="discontinued">Descontinuado</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
export type { FilterValues };
