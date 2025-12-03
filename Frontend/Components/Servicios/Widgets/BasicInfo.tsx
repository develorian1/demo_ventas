"use client";

import React, { useState } from 'react';
import styles from './BasicInfo.module.css';

export interface BasicInfoData {
  name: string;
  description: string;
}

interface BasicInfoProps {
  data?: BasicInfoData;
  onChange?: (data: BasicInfoData) => void;
}

const BasicInfo: React.FC<BasicInfoProps> = ({ 
  data = { name: '', description: '' },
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
      <h3 className={styles.widgetTitle}>3.B.1. Información básica</h3>
      <div className={styles.formGroup}>
        <label htmlFor="service-name" className={styles.label}>
          Nombre del servicio <span className={styles.required}>*</span>
        </label>
        <input
          id="service-name"
          type="text"
          className={styles.input}
          placeholder="Ingrese el nombre del servicio"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="service-description" className={styles.label}>
          Descripción
        </label>
        <textarea
          id="service-description"
          className={styles.textarea}
          placeholder="Ingrese una descripción del servicio"
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={4}
        />
        <small className={styles.helpText}>Descripción detallada del servicio ofrecido</small>
      </div>
    </div>
  );
};

export default BasicInfo;

