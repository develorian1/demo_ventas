"use client";

import React from 'react';
import { Warehouse, MapPin } from 'lucide-react';
import styles from './WarehouseSelector.module.css';

export interface Warehouse {
  id: string;
  name: string;
  location?: string;
  address?: string;
}

interface WarehouseSelectorProps {
  warehouses: Warehouse[];
  selectedWarehouseId?: string;
  onWarehouseChange?: (warehouseId: string | undefined) => void;
}

const WarehouseSelector: React.FC<WarehouseSelectorProps> = ({
  warehouses,
  selectedWarehouseId,
  onWarehouseChange,
}) => {
  const selectedWarehouse = warehouses.find(w => w.id === selectedWarehouseId);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Warehouse size={20} className={styles.icon} />
        <h3 className={styles.title}>Selector de Almacén</h3>
      </div>
      <div className={styles.selector}>
        <select
          className={styles.select}
          value={selectedWarehouseId || ''}
          onChange={(e) => onWarehouseChange?.(e.target.value || undefined)}
        >
          <option value="">Todos los almacenes</option>
          {warehouses.map((warehouse) => (
            <option key={warehouse.id} value={warehouse.id}>
              {warehouse.name}
            </option>
          ))}
        </select>
      </div>
      {selectedWarehouse && (
        <div className={styles.warehouseInfo}>
          <div className={styles.infoRow}>
            <MapPin size={16} className={styles.infoIcon} />
            <span className={styles.infoLabel}>Ubicación:</span>
            <span className={styles.infoValue}>
              {selectedWarehouse.location || selectedWarehouse.address || 'No especificada'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default WarehouseSelector;

