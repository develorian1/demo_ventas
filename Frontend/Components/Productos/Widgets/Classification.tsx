"use client";

import React, { useState } from 'react';
import styles from './Classification.module.css';

export interface ClassificationData {
  category: string;
  subcategory: string;
}

interface ClassificationProps {
  data?: ClassificationData;
  categories?: string[];
  subcategories?: string[];
  onChange?: (data: ClassificationData) => void;
}

const Classification: React.FC<ClassificationProps> = ({ 
  data = { category: '', subcategory: '' },
  categories = [],
  subcategories = [],
  onChange 
}) => {
  const [formData, setFormData] = useState<ClassificationData>(data);

  const handleChange = (field: keyof ClassificationData, value: string) => {
    const newData = { ...formData, [field]: value };
    // Reset subcategory when category changes
    if (field === 'category') {
      newData.subcategory = '';
    }
    setFormData(newData);
    onChange?.(newData);
  };

  // Filter subcategories based on selected category
  const availableSubcategories = formData.category 
    ? subcategories.filter(sub => sub.startsWith(formData.category))
    : subcategories;

  return (
    <div className={styles.classificationContainer}>
      <h3 className={styles.widgetTitle}>2.B.3. Clasificación</h3>
      <div className={styles.formGroup}>
        <label htmlFor="product-category" className={styles.label}>
          Categoría <span className={styles.required}>*</span>
        </label>
        <select
          id="product-category"
          className={styles.select}
          value={formData.category}
          onChange={(e) => handleChange('category', e.target.value)}
        >
          <option value="">Seleccione una categoría</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <small className={styles.helpText}>
          Seleccione la categoría principal del producto
        </small>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="product-subcategory" className={styles.label}>
          Subcategoría
        </label>
        <select
          id="product-subcategory"
          className={styles.select}
          value={formData.subcategory}
          onChange={(e) => handleChange('subcategory', e.target.value)}
          disabled={!formData.category}
        >
          <option value="">Seleccione una subcategoría</option>
          {availableSubcategories.map((subcategory) => (
            <option key={subcategory} value={subcategory}>
              {subcategory}
            </option>
          ))}
        </select>
        <small className={styles.helpText}>
          {formData.category 
            ? 'Seleccione una subcategoría (opcional)'
            : 'Primero seleccione una categoría'}
        </small>
      </div>
    </div>
  );
};

export default Classification;

