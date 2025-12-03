"use client";

import React, { useState, useEffect } from 'react';
import styles from './Impuestos.module.css';

export interface ImpuestoData {
  base: number;
  tipo: 'IVA' | 'IEPS' | 'ISR';
  tasa: number;
  importe: number;
}

interface ImpuestosProps {
  impuestos?: ImpuestoData[];
  subtotal: number;
  onChange?: (impuestos: ImpuestoData[]) => void;
  readOnly?: boolean;
}

const Impuestos: React.FC<ImpuestosProps> = ({
  impuestos = [],
  subtotal,
  onChange,
  readOnly = false,
}) => {
  const [items, setItems] = useState<ImpuestoData[]>(
    impuestos.length > 0 ? impuestos : []
  );

  useEffect(() => {
    // Auto-calculate IVA if no impuestos exist
    if (items.length === 0 && subtotal > 0 && !readOnly) {
      const iva: ImpuestoData = {
        base: subtotal,
        tipo: 'IVA',
        tasa: 16,
        importe: subtotal * 0.16,
      };
      setItems([iva]);
      onChange?.([iva]);
    }
  }, [subtotal, readOnly]);

  const handleUpdateImpuesto = (index: number, field: keyof ImpuestoData, value: any) => {
    const newItems = [...items];
    const updated = { ...newItems[index], [field]: value };
    
    // Recalculate importe
    if (field === 'base' || field === 'tasa') {
      updated.importe = updated.base * (updated.tasa / 100);
    }
    
    newItems[index] = updated;
    setItems(newItems);
    onChange?.(newItems);
  };

  const handleAddImpuesto = () => {
    const newImpuesto: ImpuestoData = {
      base: subtotal,
      tipo: 'IVA',
      tasa: 0,
      importe: 0,
    };
    const newItems = [...items, newImpuesto];
    setItems(newItems);
    onChange?.(newItems);
  };

  const handleRemoveImpuesto = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    onChange?.(newItems);
  };

  const totalImpuestos = items.reduce((sum, item) => sum + item.importe, 0);

  return (
    <div className={styles.impuestosContainer}>
      <h3 className={styles.sectionTitle}>Impuestos</h3>
      {items.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No hay impuestos configurados</p>
          {!readOnly && (
            <button className={styles.addButton} onClick={handleAddImpuesto}>
              Agregar impuesto
            </button>
          )}
        </div>
      ) : (
        <div className={styles.impuestosList}>
          {items.map((impuesto, index) => (
            <div key={index} className={styles.impuestoItem}>
              <div className={styles.impuestoRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Tipo</label>
                  <select
                    className={styles.select}
                    value={impuesto.tipo}
                    onChange={(e) => handleUpdateImpuesto(index, 'tipo', e.target.value as ImpuestoData['tipo'])}
                    disabled={readOnly}
                  >
                    <option value="IVA">IVA</option>
                    <option value="IEPS">IEPS</option>
                    <option value="ISR">ISR</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Base</label>
                  <input
                    type="number"
                    className={styles.input}
                    value={impuesto.base}
                    onChange={(e) => handleUpdateImpuesto(index, 'base', Number(e.target.value))}
                    readOnly={readOnly}
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Tasa (%)</label>
                  <input
                    type="number"
                    className={styles.input}
                    value={impuesto.tasa}
                    onChange={(e) => handleUpdateImpuesto(index, 'tasa', Number(e.target.value))}
                    readOnly={readOnly}
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Importe</label>
                  <div className={styles.importeDisplay}>
                    {new Intl.NumberFormat('es-MX', {
                      style: 'currency',
                      currency: 'MXN',
                    }).format(impuesto.importe)}
                  </div>
                </div>
                {!readOnly && (
                  <button
                    className={styles.removeButton}
                    onClick={() => handleRemoveImpuesto(index)}
                    title="Eliminar impuesto"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          ))}
          <div className={styles.totalImpuestos}>
            <span className={styles.totalLabel}>Total Impuestos:</span>
            <span className={styles.totalAmount}>
              {new Intl.NumberFormat('es-MX', {
                style: 'currency',
                currency: 'MXN',
              }).format(totalImpuestos)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Impuestos;

