"use client";

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import styles from './Taxes.module.css';

export interface TaxRate {
  id: string;
  name: string;
  rate: number;
}

export interface TaxesData {
  taxRates: TaxRate[];
}

interface TaxesProps {
  data?: TaxesData;
  availableTaxRates?: TaxRate[];
  onChange?: (data: TaxesData) => void;
}

const Taxes: React.FC<TaxesProps> = ({ 
  data = { taxRates: [] },
  availableTaxRates = [
    { id: 'iva', name: 'IVA', rate: 21 },
    { id: 'igic', name: 'IGIC', rate: 7 },
    { id: 'ieps', name: 'IEPS', rate: 8 },
  ],
  onChange 
}) => {
  const [formData, setFormData] = useState<TaxesData>(data);
  const [showAddTax, setShowAddTax] = useState(false);
  const [selectedTaxId, setSelectedTaxId] = useState('');

  const handleAddTax = () => {
    if (!selectedTaxId) return;

    const taxToAdd = availableTaxRates.find(tax => tax.id === selectedTaxId);
    if (!taxToAdd) return;

    const alreadyAdded = formData.taxRates.some(tax => tax.id === selectedTaxId);
    if (alreadyAdded) {
      alert('Este impuesto ya está agregado');
      return;
    }

    const newTaxRates = [...formData.taxRates, taxToAdd];
    const newData = { taxRates: newTaxRates };
    setFormData(newData);
    onChange?.(newData);
    setSelectedTaxId('');
    setShowAddTax(false);
  };

  const handleRemoveTax = (id: string) => {
    const newTaxRates = formData.taxRates.filter(tax => tax.id !== id);
    const newData = { taxRates: newTaxRates };
    setFormData(newData);
    onChange?.(newData);
  };

  const handleTaxRateChange = (id: string, rate: number) => {
    const newTaxRates = formData.taxRates.map(tax => 
      tax.id === id ? { ...tax, rate } : tax
    );
    const newData = { taxRates: newTaxRates };
    setFormData(newData);
    onChange?.(newData);
  };

  const availableToAdd = availableTaxRates.filter(
    tax => !formData.taxRates.some(addedTax => addedTax.id === tax.id)
  );

  return (
    <div className={styles.taxesContainer}>
      <h3 className={styles.widgetTitle}>2.B.6. Impuestos</h3>
      
      <div className={styles.taxList}>
        {formData.taxRates.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No hay impuestos aplicados</p>
            <small>Agregue los impuestos que aplican a este producto</small>
          </div>
        ) : (
          formData.taxRates.map((tax) => (
            <div key={tax.id} className={styles.taxItem}>
              <div className={styles.taxInfo}>
                <span className={styles.taxName}>{tax.name}</span>
                <div className={styles.taxRateInput}>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    className={styles.rateInput}
                    value={tax.rate}
                    onChange={(e) => handleTaxRateChange(tax.id, parseFloat(e.target.value) || 0)}
                  />
                  <span className={styles.percentSymbol}>%</span>
                </div>
              </div>
              <button
                className={styles.removeButton}
                onClick={() => handleRemoveTax(tax.id)}
                title="Eliminar impuesto"
              >
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      {availableToAdd.length > 0 && (
        <div className={styles.addTaxSection}>
          {!showAddTax ? (
            <button
              className={styles.addButton}
              onClick={() => setShowAddTax(true)}
            >
              <Plus size={16} />
              Agregar impuesto
            </button>
          ) : (
            <div className={styles.addTaxForm}>
              <select
                className={styles.taxSelect}
                value={selectedTaxId}
                onChange={(e) => setSelectedTaxId(e.target.value)}
              >
                <option value="">Seleccione un impuesto</option>
                {availableToAdd.map((tax) => (
                  <option key={tax.id} value={tax.id}>
                    {tax.name} ({tax.rate}%)
                  </option>
                ))}
              </select>
              <div className={styles.addTaxActions}>
                <button
                  className={styles.confirmButton}
                  onClick={handleAddTax}
                  disabled={!selectedTaxId}
                >
                  Agregar
                </button>
                <button
                  className={styles.cancelButton}
                  onClick={() => {
                    setShowAddTax(false);
                    setSelectedTaxId('');
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {formData.taxRates.length > 0 && (
        <div className={styles.summary}>
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Total de impuestos:</span>
            <span className={styles.summaryValue}>
              {formData.taxRates.reduce((sum, tax) => sum + tax.rate, 0).toFixed(2)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Taxes;

