"use client";

import React, { useState } from 'react';
import styles from './Prices.module.css';

export interface PricesData {
  basePrice: number;
  salePrice: number;
  costPrice: number;
  currency: string;
}

interface PricesProps {
  data?: PricesData;
  onChange?: (data: PricesData) => void;
}

const Prices: React.FC<PricesProps> = ({ 
  data = { basePrice: 0, salePrice: 0, costPrice: 0, currency: 'USD' },
  onChange 
}) => {
  const [formData, setFormData] = useState<PricesData>(data);

  const handleChange = (field: keyof PricesData, value: string | number) => {
    const numValue = typeof value === 'string' && field !== 'currency' 
      ? parseFloat(value) || 0 
      : value;
    const newData = { ...formData, [field]: numValue };
    setFormData(newData);
    onChange?.(newData);
  };

  const calculateMargin = () => {
    if (formData.salePrice > 0 && formData.costPrice > 0) {
      const margin = ((formData.salePrice - formData.costPrice) / formData.salePrice) * 100;
      return margin.toFixed(2);
    }
    return '0.00';
  };

  const calculateProfit = () => {
    return (formData.salePrice - formData.costPrice).toFixed(2);
  };

  return (
    <div className={styles.pricesContainer}>
      <h3 className={styles.widgetTitle}>2.B.5. Precios</h3>
      
      <div className={styles.formGroup}>
        <label htmlFor="cost-price" className={styles.label}>
          Precio de costo
        </label>
        <div className={styles.inputGroup}>
          <span className={styles.currencySymbol}>{formData.currency}</span>
          <input
            id="cost-price"
            type="number"
            step="0.01"
            min="0"
            className={styles.input}
            placeholder="0.00"
            value={formData.costPrice || ''}
            onChange={(e) => handleChange('costPrice', e.target.value)}
          />
        </div>
        <small className={styles.helpText}>Precio al que se compró el producto</small>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="base-price" className={styles.label}>
          Precio base <span className={styles.required}>*</span>
        </label>
        <div className={styles.inputGroup}>
          <span className={styles.currencySymbol}>{formData.currency}</span>
          <input
            id="base-price"
            type="number"
            step="0.01"
            min="0"
            className={styles.input}
            placeholder="0.00"
            value={formData.basePrice || ''}
            onChange={(e) => handleChange('basePrice', e.target.value)}
          />
        </div>
        <small className={styles.helpText}>Precio de referencia del producto</small>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="sale-price" className={styles.label}>
          Precio de venta <span className={styles.required}>*</span>
        </label>
        <div className={styles.inputGroup}>
          <span className={styles.currencySymbol}>{formData.currency}</span>
          <input
            id="sale-price"
            type="number"
            step="0.01"
            min="0"
            className={styles.input}
            placeholder="0.00"
            value={formData.salePrice || ''}
            onChange={(e) => handleChange('salePrice', e.target.value)}
          />
        </div>
        <small className={styles.helpText}>Precio al que se vende al cliente</small>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="currency" className={styles.label}>
          Moneda
        </label>
        <select
          id="currency"
          className={styles.select}
          value={formData.currency}
          onChange={(e) => handleChange('currency', e.target.value)}
        >
          <option value="USD">USD - Dólar estadounidense</option>
          <option value="EUR">EUR - Euro</option>
          <option value="MXN">MXN - Peso mexicano</option>
          <option value="ARS">ARS - Peso argentino</option>
          <option value="CLP">CLP - Peso chileno</option>
          <option value="COP">COP - Peso colombiano</option>
        </select>
      </div>

      {(formData.costPrice > 0 || formData.salePrice > 0) && (
        <div className={styles.summary}>
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Ganancia:</span>
            <span className={styles.summaryValue}>
              {formData.currency} {calculateProfit()}
            </span>
          </div>
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Margen:</span>
            <span className={styles.summaryValue}>{calculateMargin()}%</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Prices;

