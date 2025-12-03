"use client";

import React from 'react';
import styles from './TaxData.module.css';

export interface TaxDataData {
  rfc: string;
  businessName: string;
}

interface TaxDataProps {
  data: TaxDataData;
  onChange?: (data: TaxDataData) => void;
  readOnly?: boolean;
}

const TaxData: React.FC<TaxDataProps> = ({ 
  data, 
  onChange, 
  readOnly = false 
}) => {
  const handleChange = (field: keyof TaxDataData, value: string) => {
    if (onChange && !readOnly) {
      onChange({ ...data, [field]: value });
    }
  };

  return (
    <div className={styles.widget}>
      <h3 className={styles.widgetTitle}>Datos Fiscales</h3>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>RFC</label>
          <input
            type="text"
            className={styles.input}
            value={data.rfc}
            onChange={(e) => handleChange('rfc', e.target.value)}
            readOnly={readOnly}
            disabled={readOnly}
            placeholder="RFC123456789"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Razón Social</label>
          <input
            type="text"
            className={styles.input}
            value={data.businessName}
            onChange={(e) => handleChange('businessName', e.target.value)}
            readOnly={readOnly}
            disabled={readOnly}
            placeholder="Nombre de la empresa"
          />
        </div>
      </div>
    </div>
  );
};

export default TaxData;

