"use client";

import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';
import styles from './CategoryForm.module.css';

export interface CategoryFormData {
  id?: string;
  name: string;
  parentId: string | null;
  description: string;
  image?: string;
}

interface CategoryFormProps {
  category?: CategoryFormData | null;
  parentCategories?: Array<{ id: string; name: string }>;
  onSave?: (data: CategoryFormData) => void;
  onCancel?: () => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({
  category = null,
  parentCategories = [],
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    parentId: null,
    description: '',
  });

  useEffect(() => {
    if (category) {
      setFormData(category);
    } else {
      setFormData({
        name: '',
        parentId: null,
        description: '',
      });
    }
  }, [category]);

  const handleChange = (field: keyof CategoryFormData, value: string | null) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('El nombre de la categoría es requerido');
      return;
    }
    onSave?.(formData);
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      parentId: null,
      description: '',
    });
    onCancel?.();
  };

  const isEditing = !!category?.id;

  return (
    <div className={styles.categoryFormContainer}>
      <div className={styles.formHeader}>
        <h3 className={styles.widgetTitle}>
          2.D.2. Formulario de categoría
        </h3>
        {isEditing && (
          <span className={styles.editBadge}>Editando</span>
        )}
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="category-name" className={styles.label}>
            Nombre de la categoría <span className={styles.required}>*</span>
          </label>
          <input
            id="category-name"
            type="text"
            className={styles.input}
            placeholder="Ej: Electrónica, Ropa, Hogar"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="category-parent" className={styles.label}>
            Categoría padre
          </label>
          <select
            id="category-parent"
            className={styles.select}
            value={formData.parentId || ''}
            onChange={(e) => handleChange('parentId', e.target.value || null)}
          >
            <option value="">Sin categoría padre (raíz)</option>
            {parentCategories.map((parent) => (
              <option key={parent.id} value={parent.id}>
                {parent.name}
              </option>
            ))}
          </select>
          <small className={styles.helpText}>
            Seleccione una categoría padre para crear una subcategoría
          </small>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="category-description" className={styles.label}>
            Descripción
          </label>
          <textarea
            id="category-description"
            className={styles.textarea}
            rows={4}
            placeholder="Descripción opcional de la categoría"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.saveButton}>
            <Save size={16} />
            {isEditing ? 'Actualizar' : 'Crear'} categoría
          </button>
          {onCancel && (
            <button
              type="button"
              className={styles.cancelButton}
              onClick={handleCancel}
            >
              <X size={16} />
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CategoryForm;

