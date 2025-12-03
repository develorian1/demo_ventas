"use client";

import React, { useState } from 'react';
import { Filter, X, Calendar } from 'lucide-react';
import styles from './MovementFilters.module.css';

export interface MovementFilterValues {
  type?: 'all' | 'entry' | 'exit' | 'adjustment' | 'transfer';
  productId?: string;
  warehouseId?: string;
  startDate?: string;
  endDate?: string;
}

interface MovementFiltersProps {
  onFilterChange?: (filters: MovementFilterValues) => void;
  products?: Array<{ id: string; name: string }>;
  warehouses?: Array<{ id: string; name: string }>;
}

const MovementFilters: React.FC<MovementFiltersProps> = ({ 
  onFilterChange, 
  products = [],
  warehouses = []
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<MovementFilterValues>({
    type: 'all',
  });

  const handleFilterChange = (key: keyof MovementFilterValues, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters: MovementFilterValues = { type: 'all' };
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
          <span>Filtros de Movimiento</span>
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
          {/* Type Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Tipo de Movimiento</label>
            <select
              className={styles.filterSelect}
              value={filters.type || 'all'}
              onChange={(e) => handleFilterChange('type', e.target.value as MovementFilterValues['type'])}
            >
              <option value="all">Todos</option>
              <option value="entry">Entrada</option>
              <option value="exit">Salida</option>
              <option value="adjustment">Ajuste</option>
              <option value="transfer">Transferencia</option>
            </select>
          </div>

          {/* Product Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Producto</label>
            <select
              className={styles.filterSelect}
              value={filters.productId || ''}
              onChange={(e) => handleFilterChange('productId', e.target.value || undefined)}
            >
              <option value="">Todos los productos</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          {/* Warehouse Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Almacén</label>
            <select
              className={styles.filterSelect}
              value={filters.warehouseId || ''}
              onChange={(e) => handleFilterChange('warehouseId', e.target.value || undefined)}
            >
              <option value="">Todos los almacenes</option>
              {warehouses.map((warehouse) => (
                <option key={warehouse.id} value={warehouse.id}>
                  {warehouse.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>
              <Calendar size={14} />
              Rango de Fechas
            </label>
            <div className={styles.dateRange}>
              <input
                type="date"
                className={styles.dateInput}
                value={filters.startDate || ''}
                onChange={(e) => handleFilterChange('startDate', e.target.value || undefined)}
              />
              <span className={styles.dateSeparator}>-</span>
              <input
                type="date"
                className={styles.dateInput}
                value={filters.endDate || ''}
                onChange={(e) => handleFilterChange('endDate', e.target.value || undefined)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovementFilters;

