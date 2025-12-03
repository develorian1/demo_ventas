"use client";

import React, { useState } from 'react';
import { ArrowUpCircle, Save } from 'lucide-react';
import styles from './ExitForm.module.css';

export interface ExitFormData {
  productId: string;
  warehouseId: string;
  quantity: number;
  unit: string;
  date: string;
  reason?: string;
  reference?: string;
  notes?: string;
}

interface ExitFormProps {
  products?: Array<{ id: string; name: string; sku: string }>;
  warehouses?: Array<{ id: string; name: string }>;
  onSubmit?: (data: ExitFormData) => void;
  onCancel?: () => void;
}

const ExitForm: React.FC<ExitFormProps> = ({
  products = [],
  warehouses = [],
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<ExitFormData>({
    productId: '',
    warehouseId: '',
    quantity: 0,
    unit: 'unidad',
    date: new Date().toISOString().split('T')[0],
    reason: '',
    reference: '',
    notes: '',
  });

  const handleChange = (field: keyof ExitFormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.productId && formData.warehouseId && formData.quantity > 0) {
      onSubmit?.(formData);
      // Reset form
      setFormData({
        productId: '',
        warehouseId: '',
        quantity: 0,
        unit: 'unidad',
        date: new Date().toISOString().split('T')[0],
        reason: '',
        reference: '',
        notes: '',
      });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <ArrowUpCircle size={20} className={styles.icon} />
        <h3 className={styles.title}>Registrar Salida</h3>
      </div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Producto *</label>
            <select
              className={styles.select}
              value={formData.productId}
              onChange={(e) => handleChange('productId', e.target.value)}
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
              onChange={(e) => handleChange('warehouseId', e.target.value)}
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
            <label className={styles.label}>Cantidad *</label>
            <div className={styles.quantityInput}>
              <input
                type="number"
                className={styles.input}
                value={formData.quantity || ''}
                onChange={(e) => handleChange('quantity', Number(e.target.value))}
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
            <label className={styles.label}>Motivo</label>
            <select
              className={styles.select}
              value={formData.reason || ''}
              onChange={(e) => handleChange('reason', e.target.value)}
            >
              <option value="">Seleccionar motivo</option>
              <option value="sale">Venta</option>
              <option value="damaged">Dañado</option>
              <option value="expired">Vencido</option>
              <option value="return">Devolución</option>
              <option value="other">Otro</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Referencia</label>
            <input
              type="text"
              className={styles.input}
              value={formData.reference || ''}
              onChange={(e) => handleChange('reference', e.target.value)}
              placeholder="Número de orden, factura, etc."
            />
          </div>

          <div className={styles.formGroupFull}>
            <label className={styles.label}>Notas</label>
            <textarea
              className={styles.textarea}
              value={formData.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={3}
              placeholder="Observaciones adicionales..."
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
            Registrar Salida
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExitForm;

