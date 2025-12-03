"use client";

import React, { useState } from 'react';
import styles from './BasicInfo.module.css';

export interface BasicInfoData {
  name: string;
  sku: string;
  barcode: string;
}

interface BasicInfoProps {
  data?: BasicInfoData;
  onChange?: (data: BasicInfoData) => void;
}

const BasicInfo: React.FC<BasicInfoProps> = ({ 
  data = { name: '', sku: '', barcode: '' },
  onChange 
}) => {
  const [formData, setFormData] = useState<BasicInfoData>(data);

  const handleChange = (field: keyof BasicInfoData, value: string) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onChange?.(newData);
  };

  return (
    <div className={styles.basicInfoContainer}>
      <h3 className={styles.widgetTitle}>2.B.1. Información básica</h3>
      <div className={styles.formGroup}>
        <label htmlFor="product-name" className={styles.label}>
          Nombre del producto <span className={styles.required}>*</span>
        </label>
        <input
          id="product-name"
          type="text"
          className={styles.input}
          placeholder="Ingrese el nombre del producto"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="product-sku" className={styles.label}>
          SKU <span className={styles.required}>*</span>
        </label>
        <input
          id="product-sku"
          type="text"
          className={styles.input}
          placeholder="SKU-001"
          value={formData.sku}
          onChange={(e) => handleChange('sku', e.target.value)}
        />
        <small className={styles.helpText}>Código único de identificación del producto</small>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="product-barcode" className={styles.label}>
          Código de barras
        </label>
        <input
          id="product-barcode"
          type="text"
          className={styles.input}
          placeholder="1234567890123"
          value={formData.barcode}
          onChange={(e) => handleChange('barcode', e.target.value)}
        />
        <small className={styles.helpText}>Código de barras EAN/UPC (opcional)</small>
      </div>
    </div>
  );
};

export default BasicInfo;

