"use client";

import React from 'react';
import styles from './GeneralData.module.css';

export interface GeneralDataData {
  name: string;
  email: string;
  phone: string;
}

interface GeneralDataProps {
  data: GeneralDataData;
  onChange?: (data: GeneralDataData) => void;
  readOnly?: boolean;
}

const GeneralData: React.FC<GeneralDataProps> = ({ 
  data, 
  onChange, 
  readOnly = false 
}) => {
  const handleChange = (field: keyof GeneralDataData, value: string) => {
    if (onChange && !readOnly) {
      onChange({ ...data, [field]: value });
    }
  };

  return (
    <div className={styles.widget}>
      <h3 className={styles.widgetTitle}>Datos Generales</h3>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Nombre</label>
          <input
            type="text"
            className={styles.input}
            value={data.name}
            onChange={(e) => handleChange('name', e.target.value)}
            readOnly={readOnly}
            disabled={readOnly}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Email</label>
          <input
            type="email"
            className={styles.input}
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            readOnly={readOnly}
            disabled={readOnly}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Teléfono</label>
          <input
            type="tel"
            className={styles.input}
            value={data.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            readOnly={readOnly}
            disabled={readOnly}
          />
        </div>
      </div>
    </div>
  );
};

export default GeneralData;

