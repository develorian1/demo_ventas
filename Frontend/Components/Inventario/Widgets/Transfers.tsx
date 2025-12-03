"use client";

import React, { useState } from 'react';
import { ArrowRightLeft, Save } from 'lucide-react';
import styles from './Transfers.module.css';

export interface TransferFormData {
  productId: string;
  fromWarehouseId: string;
  toWarehouseId: string;
  quantity: number;
  unit: string;
  date: string;
  reason?: string;
  notes?: string;
}

interface TransfersProps {
  products?: Array<{ id: string; name: string; sku: string }>;
  warehouses?: Array<{ id: string; name: string }>;
  onSubmit?: (data: TransferFormData) => void;
  onCancel?: () => void;
  onCheckStock?: (productId: string, warehouseId: string) => Promise<number | null>;
}

const Transfers: React.FC<TransfersProps> = ({
  products = [],
  warehouses = [],
  onSubmit,
  onCancel,
  onCheckStock,
}) => {
  const [formData, setFormData] = useState<TransferFormData>({
    productId: '',
    fromWarehouseId: '',
    toWarehouseId: '',
    quantity: 0,
    unit: 'unidad',
    date: new Date().toISOString().split('T')[0],
    reason: '',
    notes: '',
  });

  const [availableStock, setAvailableStock] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof TransferFormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleProductWarehouseChange = async () => {
    if (formData.productId && formData.fromWarehouseId && onCheckStock) {
      setLoading(true);
      try {
        const stock = await onCheckStock(formData.productId, formData.fromWarehouseId);
        setAvailableStock(stock);
      } finally {
        setLoading(false);
      }
    } else {
      setAvailableStock(null);
    }
  };

  React.useEffect(() => {
    handleProductWarehouseChange();
  }, [formData.productId, formData.fromWarehouseId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      formData.productId &&
      formData.fromWarehouseId &&
      formData.toWarehouseId &&
      formData.quantity > 0 &&
      formData.fromWarehouseId !== formData.toWarehouseId
    ) {
      if (availableStock !== null && formData.quantity > availableStock) {
        alert(`No hay suficiente stock disponible. Stock actual: ${availableStock}`);
        return;
      }
      onSubmit?.(formData);
      // Reset form
      setFormData({
        productId: '',
        fromWarehouseId: '',
        toWarehouseId: '',
        quantity: 0,
        unit: 'unidad',
        date: new Date().toISOString().split('T')[0],
        reason: '',
        notes: '',
      });
      setAvailableStock(null);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <ArrowRightLeft size={20} className={styles.icon} />
        <h3 className={styles.title}>Transferencia entre Almacenes</h3>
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
            <label className={styles.label}>Almacén Origen *</label>
            <select
              className={styles.select}
              value={formData.fromWarehouseId}
              onChange={(e) => handleChange('fromWarehouseId', e.target.value)}
              required
            >
              <option value="">Seleccionar almacén origen</option>
              {warehouses.map((warehouse) => (
                <option key={warehouse.id} value={warehouse.id}>
                  {warehouse.name}
                </option>
              ))}
            </select>
            {formData.fromWarehouseId && (
              <div className={styles.stockInfo}>
                {loading ? (
                  <span className={styles.loading}>Verificando stock...</span>
                ) : availableStock !== null ? (
                  <span className={styles.stock}>
                    Stock disponible: <strong>{availableStock} {formData.unit}</strong>
                  </span>
                ) : (
                  <span className={styles.noStock}>Seleccione producto y almacén</span>
                )}
              </div>
            )}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Almacén Destino *</label>
            <select
              className={styles.select}
              value={formData.toWarehouseId}
              onChange={(e) => handleChange('toWarehouseId', e.target.value)}
              required
            >
              <option value="">Seleccionar almacén destino</option>
              {warehouses
                .filter((w) => w.id !== formData.fromWarehouseId)
                .map((warehouse) => (
                  <option key={warehouse.id} value={warehouse.id}>
                    {warehouse.name}
                  </option>
                ))}
            </select>
            {formData.fromWarehouseId === formData.toWarehouseId && (
              <span className={styles.error}>
                El almacén destino debe ser diferente al origen
              </span>
            )}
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
                max={availableStock || undefined}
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
            {availableStock !== null && formData.quantity > availableStock && (
              <span className={styles.error}>
                La cantidad excede el stock disponible
              </span>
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
            <label className={styles.label}>Motivo</label>
            <select
              className={styles.select}
              value={formData.reason || ''}
              onChange={(e) => handleChange('reason', e.target.value)}
            >
              <option value="">Seleccionar motivo</option>
              <option value="restock">Reabastecimiento</option>
              <option value="redistribution">Redistribución</option>
              <option value="sale">Venta</option>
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
          <button
            type="submit"
            className={styles.submitButton}
            disabled={
              formData.fromWarehouseId === formData.toWarehouseId ||
              (availableStock !== null && formData.quantity > availableStock)
            }
          >
            <Save size={16} />
            Realizar Transferencia
          </button>
        </div>
      </form>
    </div>
  );
};

export default Transfers;

