"use client";

import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import styles from './ManualAdjustment.module.css';

export interface AdjustmentFormData {
  productId: string;
  warehouseId: string;
  currentQuantity: number;
  newQuantity: number;
  unit: string;
  date: string;
  reason: string;
  notes?: string;
}

interface ManualAdjustmentProps {
  products?: Array<{ id: string; name: string; sku: string }>;
  warehouses?: Array<{ id: string; name: string }>;
  onSubmit?: (data: AdjustmentFormData) => void;
  onCancel?: () => void;
  onProductSelect?: (productId: string, warehouseId: string) => Promise<number | null>;
}

const ManualAdjustment: React.FC<ManualAdjustmentProps> = ({
  products = [],
  warehouses = [],
  onSubmit,
  onCancel,
  onProductSelect,
}) => {
  const [formData, setFormData] = useState<AdjustmentFormData>({
    productId: '',
    warehouseId: '',
    currentQuantity: 0,
    newQuantity: 0,
    unit: 'unidad',
    date: new Date().toISOString().split('T')[0],
    reason: '',
    notes: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof AdjustmentFormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleProductWarehouseChange = async (productId: string, warehouseId: string) => {
    setFormData({ ...formData, productId, warehouseId, currentQuantity: 0 });
    if (onProductSelect && productId && warehouseId) {
      setLoading(true);
      try {
        const currentQty = await onProductSelect(productId, warehouseId);
        if (currentQty !== null) {
          setFormData(prev => ({ ...prev, currentQuantity: currentQty, newQuantity: currentQty }));
        }
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.productId && formData.warehouseId && formData.reason) {
      onSubmit?.(formData);
      // Reset form
      setFormData({
        productId: '',
        warehouseId: '',
        currentQuantity: 0,
        newQuantity: 0,
        unit: 'unidad',
        date: new Date().toISOString().split('T')[0],
        reason: '',
        notes: '',
      });
    }
  };

  const difference = formData.newQuantity - formData.currentQuantity;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <RotateCcw size={20} className={styles.icon} />
        <h3 className={styles.title}>Ajuste Manual de Inventario</h3>
      </div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Producto *</label>
            <select
              className={styles.select}
              value={formData.productId}
              onChange={(e) => {
                const productId = e.target.value;
                handleProductWarehouseChange(productId, formData.warehouseId);
              }}
              required
            >
              <option value="">Seleccionar producto</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} ({product.sku})
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Almacén *</label>
            <select
              className={styles.select}
              value={formData.warehouseId}
              onChange={(e) => {
                const warehouseId = e.target.value;
                handleProductWarehouseChange(formData.productId, warehouseId);
              }}
              required
            >
              <option value="">Seleccionar almacén</option>
              {warehouses.map((warehouse) => (
                <option key={warehouse.id} value={warehouse.id}>
                  {warehouse.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Cantidad Actual</label>
            <div className={styles.currentQuantity}>
              {loading ? (
                <span className={styles.loading}>Cargando...</span>
              ) : (
                <span className={styles.quantityValue}>
                  {formData.currentQuantity} {formData.unit}
                </span>
              )}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Nueva Cantidad *</label>
            <div className={styles.quantityInput}>
              <input
                type="number"
                className={styles.input}
                value={formData.newQuantity || ''}
                onChange={(e) => handleChange('newQuantity', Number(e.target.value))}
                min="0"
                step="0.01"
                required
              />
              <select
                className={styles.unitSelect}
                value={formData.unit}
                onChange={(e) => handleChange('unit', e.target.value)}
              >
                <option value="unidad">unidad</option>
                <option value="kg">kg</option>
                <option value="litro">litro</option>
                <option value="metro">metro</option>
                <option value="caja">caja</option>
              </select>
            </div>
            {formData.currentQuantity > 0 && (
              <div className={styles.difference}>
                Diferencia: 
                <span className={difference >= 0 ? styles.positive : styles.negative}>
                  {difference >= 0 ? '+' : ''}{difference} {formData.unit}
                </span>
              </div>
            )}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Fecha *</label>
            <input
              type="date"
              className={styles.input}
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Motivo del Ajuste *</label>
            <select
              className={styles.select}
              value={formData.reason}
              onChange={(e) => handleChange('reason', e.target.value)}
              required
            >
              <option value="">Seleccionar motivo</option>
              <option value="inventory_count">Conteo de inventario</option>
              <option value="damaged">Producto dañado</option>
              <option value="lost">Producto perdido</option>
              <option value="found">Producto encontrado</option>
              <option value="correction">Corrección de error</option>
              <option value="other">Otro</option>
            </select>
          </div>

          <div className={styles.formGroupFull}>
            <label className={styles.label}>Notas</label>
            <textarea
              className={styles.textarea}
              value={formData.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={3}
              placeholder="Detalles del ajuste..."
            />
          </div>
        </div>

        <div className={styles.formActions}>
          {onCancel && (
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onCancel}
            >
              Cancelar
            </button>
          )}
          <button type="submit" className={styles.submitButton}>
            <Save size={16} />
            Aplicar Ajuste
          </button>
        </div>
      </form>
    </div>
  );
};

export default ManualAdjustment;

