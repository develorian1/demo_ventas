"use client";

import React, { useState } from 'react';
import styles from './PriceAndDuration.module.css';

export interface PriceAndDurationData {
  price: number;
  duration: number; // in minutes
  currency: string;
}

interface PriceAndDurationProps {
  data?: PriceAndDurationData;
  onChange?: (data: PriceAndDurationData) => void;
}

const PriceAndDuration: React.FC<PriceAndDurationProps> = ({ 
  data = { price: 0, duration: 0, currency: 'EUR' },
  onChange 
}) => {
  const [formData, setFormData] = useState<PriceAndDurationData>(data);

  const handleChange = (field: keyof PriceAndDurationData, value: string | number) => {
    const numValue = typeof value === 'string' && field !== 'currency' 
      ? parseFloat(value) || 0 
      : value;
    const newData = { ...formData, [field]: numValue };
    setFormData(newData);
    onChange?.(newData);
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} minutos`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins > 0) {
      return `${hours} hora${hours > 1 ? 's' : ''} y ${mins} minuto${mins > 1 ? 's' : ''}`;
    }
    return `${hours} hora${hours > 1 ? 's' : ''}`;
  };

  return (
    <div className={styles.priceAndDurationContainer}>
      <h3 className={styles.widgetTitle}>3.B.2. Precio y duración</h3>
      
      <div className={styles.formGroup}>
        <label htmlFor="service-price" className={styles.label}>
          Precio <span className={styles.required}>*</span>
        </label>
        <div className={styles.inputGroup}>
          <span className={styles.currencySymbol}>{formData.currency}</span>
          <input
            id="service-price"
            type="number"
            step="0.01"
            min="0"
            className={styles.input}
            placeholder="0.00"
            value={formData.price || ''}
            onChange={(e) => handleChange('price', e.target.value)}
          />
        </div>
        <small className={styles.helpText}>Costo del servicio</small>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="service-duration" className={styles.label}>
          Duración estimada <span className={styles.required}>*</span>
        </label>
        <div className={styles.durationInputGroup}>
          <input
            id="service-duration"
            type="number"
            min="0"
            step="1"
            className={styles.input}
            placeholder="0"
            value={formData.duration || ''}
            onChange={(e) => handleChange('duration', e.target.value)}
          />
          <span className={styles.durationUnit}>minutos</span>
        </div>
        {formData.duration > 0 && (
          <small className={styles.durationPreview}>
            ≈ {formatDuration(formData.duration)}
          </small>
        )}
        <small className={styles.helpText}>Tiempo estimado de duración del servicio en minutos</small>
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
          <option value="EUR">EUR - Euro</option>
          <option value="USD">USD - Dólar estadounidense</option>
          <option value="MXN">MXN - Peso mexicano</option>
          <option value="ARS">ARS - Peso argentino</option>
          <option value="CLP">CLP - Peso chileno</option>
          <option value="COP">COP - Peso colombiano</option>
        </select>
      </div>
    </div>
  );
};

export default PriceAndDuration;

