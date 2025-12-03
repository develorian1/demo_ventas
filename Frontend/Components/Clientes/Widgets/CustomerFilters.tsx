"use client";

import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import styles from './CustomerFilters.module.css';

export interface CustomerFilterValues {
  segment?: 'nuevo' | 'recurrente' | 'inactivo' | 'all';
  group?: string;
  status?: 'active' | 'inactive' | 'all';
}

interface CustomerFiltersProps {
  onFilterChange?: (filters: CustomerFilterValues) => void;
  groups?: string[];
}

const CustomerFilters: React.FC<CustomerFiltersProps> = ({ 
  onFilterChange, 
  groups = [] 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<CustomerFilterValues>({
    segment: 'all',
    status: 'all',
  });

  const handleFilterChange = (key: keyof CustomerFilterValues, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters: CustomerFilterValues = { 
      segment: 'all',
      status: 'all',
    };
    setFilters(clearedFilters);
    onFilterChange?.(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== undefined && value !== '' && value !== 'all'
  );

  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filtersHeader}>
        <button
          className={styles.toggleButton}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Filter size={18} />
          <span>Filtros</span>
          {hasActiveFilters && <span className={styles.badge}>Activos</span>}
        </button>
        {hasActiveFilters && (
          <button
            className={styles.clearButton}
            onClick={handleClearFilters}
            title="Limpiar filtros"
          >
            <X size={16} />
            Limpiar
          </button>
        )}
      </div>

      {isExpanded && (
        <div className={styles.filtersContent}>
          {/* Segment Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Segmento</label>
            <select
              className={styles.filterSelect}
              value={filters.segment || 'all'}
              onChange={(e) => handleFilterChange('segment', e.target.value as CustomerFilterValues['segment'])}
            >
              <option value="all">Todos</option>
              <option value="nuevo">Nuevo</option>
              <option value="recurrente">Recurrente</option>
              <option value="inactivo">Inactivo</option>
            </select>
          </div>

          {/* Group Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Grupo</label>
            <select
              className={styles.filterSelect}
              value={filters.group || ''}
              onChange={(e) => handleFilterChange('group', e.target.value || undefined)}
            >
              <option value="">Todos los grupos</option>
              {groups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Estado</label>
            <select
              className={styles.filterSelect}
              value={filters.status || 'all'}
              onChange={(e) => handleFilterChange('status', e.target.value as CustomerFilterValues['status'])}
            >
              <option value="all">Todos</option>
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerFilters;

