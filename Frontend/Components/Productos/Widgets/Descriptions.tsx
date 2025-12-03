"use client";

import React, { useState } from 'react';
import styles from './Descriptions.module.css';

export interface DescriptionsData {
  shortDescription: string;
  longDescription: string;
}

interface DescriptionsProps {
  data?: DescriptionsData;
  onChange?: (data: DescriptionsData) => void;
}

const Descriptions: React.FC<DescriptionsProps> = ({ 
  data = { shortDescription: '', longDescription: '' },
  onChange 
}) => {
  const [formData, setFormData] = useState<DescriptionsData>(data);

  const handleChange = (field: keyof DescriptionsData, value: string) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onChange?.(newData);
  };

  return (
    <div className={styles.descriptionsContainer}>
      <h3 className={styles.widgetTitle}>2.B.2. Descripciones</h3>
      <div className={styles.formGroup}>
        <label htmlFor="short-description" className={styles.label}>
          Descripción corta
        </label>
        <textarea
          id="short-description"
          className={styles.textarea}
          rows={3}
          placeholder="Breve descripción del producto (aparece en listados y tarjetas)"
          value={formData.shortDescription}
          onChange={(e) => handleChange('shortDescription', e.target.value)}
          maxLength={200}
        />
        <div className={styles.charCount}>
          {formData.shortDescription.length}/200 caracteres
        </div>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="long-description" className={styles.label}>
          Descripción larga
        </label>
        <textarea
          id="long-description"
          className={styles.textarea}
          rows={8}
          placeholder="Descripción detallada del producto (aparece en la página del producto)"
          value={formData.longDescription}
          onChange={(e) => handleChange('longDescription', e.target.value)}
        />
        <small className={styles.helpText}>
          Puede incluir características, especificaciones y detalles del producto
        </small>
      </div>
    </div>
  );
};

export default Descriptions;

