"use client";

import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import styles from './InvoiceFilters.module.css';

export interface InvoiceFilterValues {
  startDate?: string;
  endDate?: string;
  status?: 'pendiente' | 'pagada' | 'cancelada' | 'vencida' | 'all';
  minAmount?: number;
  maxAmount?: number;
}

interface InvoiceFiltersProps {
  onFilterChange?: (filters: InvoiceFilterValues) => void;
}

const InvoiceFilters: React.FC<InvoiceFiltersProps> = ({ 
  onFilterChange
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<InvoiceFilterValues>({
    status: 'all',
  });

  const handleFilterChange = (key: keyof InvoiceFilterValues, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters: InvoiceFilterValues = { status: 'all' };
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
          {/* Date Range */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Rango de Fechas</label>
            <div className={styles.dateInputs}>
              <input
                type="date"
                className={styles.dateInput}
                value={filters.startDate || ''}
                onChange={(e) => handleFilterChange('startDate', e.target.value || undefined)}
              />
              <span className={styles.rangeSeparator}>-</span>
              <input
                type="date"
                className={styles.dateInput}
                value={filters.endDate || ''}
                onChange={(e) => handleFilterChange('endDate', e.target.value || undefined)}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Estado</label>
            <select
              className={styles.filterSelect}
              value={filters.status || 'all'}
              onChange={(e) => handleFilterChange('status', e.target.value as InvoiceFilterValues['status'])}
            >
              <option value="all">Todos</option>
              <option value="pendiente">Pendiente</option>
              <option value="pagada">Pagada</option>
              <option value="cancelada">Cancelada</option>
              <option value="vencida">Vencida</option>
            </select>
          </div>

          {/* Amount Range */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Rango de Monto</label>
            <div className={styles.rangeInputs}>
              <input
                type="number"
                className={styles.rangeInput}
                placeholder="Mínimo"
                value={filters.minAmount || ''}
                onChange={(e) => handleFilterChange('minAmount', e.target.value ? Number(e.target.value) : undefined)}
              />
              <span className={styles.rangeSeparator}>-</span>
              <input
                type="number"
                className={styles.rangeInput}
                placeholder="Máximo"
                value={filters.maxAmount || ''}
                onChange={(e) => handleFilterChange('maxAmount', e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceFilters;

