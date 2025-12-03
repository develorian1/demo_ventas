"use client";

import React from 'react';
import styles from './GroupForm.module.css';

export interface GroupFormData {
  id?: string;
  name: string;
  description: string;
  discount?: number;
}

interface GroupFormProps {
  data: GroupFormData | null;
  onChange?: (data: GroupFormData) => void;
  onSave?: (data: GroupFormData) => void;
  onCancel?: () => void;
}

const GroupForm: React.FC<GroupFormProps> = ({
  data,
  onChange,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = React.useState<GroupFormData>(
    data || { name: '', description: '', discount: 0 }
  );

  React.useEffect(() => {
    if (data) {
      setFormData(data);
    } else {
      setFormData({ name: '', description: '', discount: 0 });
    }
  }, [data]);

  const handleChange = (field: keyof GroupFormData, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onChange?.(newData);
  };

  const handleSave = () => {
    if (formData.name.trim()) {
      onSave?.(formData);
    }
  };

  const handleCancel = () => {
    if (data) {
      setFormData(data);
    } else {
      setFormData({ name: '', description: '', discount: 0 });
    }
    onCancel?.();
  };

  if (!data && !onSave) {
    return (
      <div className={styles.widget}>
        <h3 className={styles.widgetTitle}>Formulario de Grupo</h3>
        <div className={styles.emptyState}>
          <p>Seleccione un grupo para editar o cree uno nuevo</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.widget}>
      <h3 className={styles.widgetTitle}>
        {data?.id ? 'Editar Grupo' : 'Crear Grupo'}
      </h3>

      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Nombre del Grupo *</label>
          <input
            type="text"
            className={styles.input}
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Ej: Mayorista, Minorista, VIP"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Descripción</label>
          <textarea
            className={styles.textarea}
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Descripción del grupo..."
            rows={3}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Descuento (%)</label>
          <input
            type="number"
            className={styles.input}
            value={formData.discount || 0}
            onChange={(e) => handleChange('discount', Number(e.target.value))}
            min="0"
            max="100"
            step="0.1"
          />
        </div>
      </div>

      {onSave && (
        <div className={styles.formActions}>
          <button
            className={styles.saveButton}
            onClick={handleSave}
            disabled={!formData.name.trim()}
          >
            {data?.id ? 'Actualizar' : 'Crear'} Grupo
          </button>
          {onCancel && (
            <button
              className={styles.cancelButton}
              onClick={handleCancel}
            >
              Cancelar
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default GroupForm;

