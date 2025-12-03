"use client";

import React, { useState } from 'react';
import styles from './Inventory.module.css';

export interface InventoryData {
  stock: number;
  unitOfMeasure: string;
  minStock: number;
  maxStock: number;
  trackInventory: boolean;
}

interface InventoryProps {
  data?: InventoryData;
  onChange?: (data: InventoryData) => void;
}

const unitOptions = [
  { value: 'unidad', label: 'Unidad' },
  { value: 'kg', label: 'Kilogramo (kg)' },
  { value: 'g', label: 'Gramo (g)' },
  { value: 'l', label: 'Litro (l)' },
  { value: 'ml', label: 'Mililitro (ml)' },
  { value: 'm', label: 'Metro (m)' },
  { value: 'cm', label: 'Centímetro (cm)' },
  { value: 'm2', label: 'Metro cuadrado (m²)' },
  { value: 'm3', label: 'Metro cúbico (m³)' },
  { value: 'caja', label: 'Caja' },
  { value: 'paquete', label: 'Paquete' },
];

const Inventory: React.FC<InventoryProps> = ({ 
  data = { 
    stock: 0, 
    unitOfMeasure: 'unidad', 
    minStock: 0, 
    maxStock: 0,
    trackInventory: true
  },
  onChange 
}) => {
  const [formData, setFormData] = useState<InventoryData>(data);

  const handleChange = (field: keyof InventoryData, value: string | number | boolean) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onChange?.(newData);
  };

  const getStockStatus = () => {
    if (!formData.trackInventory) return null;
    if (formData.stock <= 0) return { label: 'Sin stock', class: styles.stockOut };
    if (formData.minStock > 0 && formData.stock <= formData.minStock) {
      return { label: 'Stock bajo', class: styles.lowStock };
    }
    return { label: 'En stock', class: styles.inStock };
  };

  const stockStatus = getStockStatus();

  return (
    <div className={styles.inventoryContainer}>
      <h3 className={styles.widgetTitle}>2.B.7. Inventario</h3>
      
      <div className={styles.formGroup}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={formData.trackInventory}
            onChange={(e) => handleChange('trackInventory', e.target.checked)}
          />
          <span>Controlar inventario</span>
        </label>
        <small className={styles.helpText}>
          Activar para llevar control de stock de este producto
        </small>
      </div>

      {formData.trackInventory && (
        <>
          <div className={styles.formGroup}>
            <label htmlFor="stock" className={styles.label}>
              Stock actual <span className={styles.required}>*</span>
            </label>
            <input
              id="stock"
              type="number"
              min="0"
              step="1"
              className={styles.input}
              placeholder="0"
              value={formData.stock || ''}
              onChange={(e) => handleChange('stock', parseInt(e.target.value) || 0)}
            />
            {stockStatus && (
              <div className={styles.stockStatus}>
                <span className={stockStatus.class}>{stockStatus.label}</span>
              </div>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="unit-of-measure" className={styles.label}>
              Unidad de medida <span className={styles.required}>*</span>
            </label>
            <select
              id="unit-of-measure"
              className={styles.select}
              value={formData.unitOfMeasure}
              onChange={(e) => handleChange('unitOfMeasure', e.target.value)}
            >
              {unitOptions.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="min-stock" className={styles.label}>
                Stock mínimo
              </label>
              <input
                id="min-stock"
                type="number"
                min="0"
                step="1"
                className={styles.input}
                placeholder="0"
                value={formData.minStock || ''}
                onChange={(e) => handleChange('minStock', parseInt(e.target.value) || 0)}
              />
              <small className={styles.helpText}>Alerta cuando el stock esté por debajo</small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="max-stock" className={styles.label}>
                Stock máximo
              </label>
              <input
                id="max-stock"
                type="number"
                min="0"
                step="1"
                className={styles.input}
                placeholder="0"
                value={formData.maxStock || ''}
                onChange={(e) => handleChange('maxStock', parseInt(e.target.value) || 0)}
              />
              <small className={styles.helpText}>Capacidad máxima de almacenamiento</small>
            </div>
          </div>
        </>
      )}

      {!formData.trackInventory && (
        <div className={styles.infoBox}>
          <p>El inventario no se está controlando para este producto.</p>
          <small>Active el control de inventario para gestionar el stock.</small>
        </div>
      )}
    </div>
  );
};

export default Inventory;

