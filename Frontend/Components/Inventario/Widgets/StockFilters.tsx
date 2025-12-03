"use client";

import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import styles from './StockFilters.module.css';

export interface StockFilterValues {
  product?: string;
  warehouse?: string;
  status?: 'all' | 'in_stock' | 'low_stock' | 'out_of_stock';
}

interface StockFiltersProps {
  onFilterChange?: (filters: StockFilterValues) => void;
  products?: Array<{ id: string; name: string }>;
  warehouses?: Array<{ id: string; name: string }>;
}

const StockFilters: React.FC<StockFiltersProps> = ({ 
  onFilterChange, 
  products = [],
  warehouses = []
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<StockFilterValues>({
    status: 'all',
  });

  const handleFilterChange = (key: keyof StockFilterValues, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters: StockFilterValues = { status: 'all' };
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
          {/* Product Filter */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Producto</label>
            <select
              className={styles.filterSelect}
              value={filters.product || ''}
              onChange={(e) => handleFilterChange('product', e.target.value || undefined)}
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
              value={filters.warehouse || ''}
              onChange={(e) => handleFilterChange('warehouse', e.target.value || undefined)}
            >
              <option value="">Todos los almacenes</option>
              {warehouses.map((warehouse) => (
                <option key={warehouse.id} value={warehouse.id}>
                  {warehouse.name}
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
              onChange={(e) => handleFilterChange('status', e.target.value as StockFilterValues['status'])}
            >
              <option value="all">Todos</option>
              <option value="in_stock">En Stock</option>
              <option value="low_stock">Stock Bajo</option>
              <option value="out_of_stock">Sin Stock</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockFilters;

