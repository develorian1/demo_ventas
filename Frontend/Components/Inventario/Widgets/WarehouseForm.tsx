"use client";

import React, { useState, useEffect } from 'react';
import { Warehouse, Save, X } from 'lucide-react';
import styles from './WarehouseForm.module.css';

export interface WarehouseFormData {
  id?: string;
  name: string;
  location?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  phone?: string;
  email?: string;
  manager?: string;
  status: 'active' | 'inactive';
  notes?: string;
}

interface WarehouseFormProps {
  warehouse?: WarehouseFormData | null;
  onSave?: (data: WarehouseFormData) => void;
  onCancel?: () => void;
}

const WarehouseForm: React.FC<WarehouseFormProps> = ({
  warehouse,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<WarehouseFormData>({
    name: '',
    location: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: '',
    email: '',
    manager: '',
    status: 'active',
    notes: '',
  });

  useEffect(() => {
    if (warehouse) {
      setFormData(warehouse);
    } else {
      setFormData({
        name: '',
        location: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        phone: '',
        email: '',
        manager: '',
        status: 'active',
        notes: '',
      });
    }
  }, [warehouse]);

  const handleChange = (field: keyof WarehouseFormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim()) {
      onSave?.(formData);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Warehouse size={20} className={styles.icon} />
        <h3 className={styles.title}>
          {warehouse?.id ? 'Editar Almacén' : 'Crear Almacén'}
        </h3>
      </div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Nombre *</label>
            <input
              type="text"
              className={styles.input}
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
              placeholder="Nombre del almacén"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Ubicación</label>
            <input
              type="text"
              className={styles.input}
              value={formData.location || ''}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder="Ej: Pasillo A, Estante 3"
            />
          </div>

          <div className={styles.formGroupFull}>
            <label className={styles.label}>Dirección</label>
            <input
              type="text"
              className={styles.input}
              value={formData.address || ''}
              onChange={(e) => handleChange('address', e.target.value)}
              placeholder="Dirección completa"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Ciudad</label>
            <input
              type="text"
              className={styles.input}
              value={formData.city || ''}
              onChange={(e) => handleChange('city', e.target.value)}
              placeholder="Ciudad"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Estado/Provincia</label>
            <input
              type="text"
              className={styles.input}
              value={formData.state || ''}
              onChange={(e) => handleChange('state', e.target.value)}
              placeholder="Estado o provincia"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Código Postal</label>
            <input
              type="text"
              className={styles.input}
              value={formData.zipCode || ''}
              onChange={(e) => handleChange('zipCode', e.target.value)}
              placeholder="Código postal"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>País</label>
            <input
              type="text"
              className={styles.input}
              value={formData.country || ''}
              onChange={(e) => handleChange('country', e.target.value)}
              placeholder="País"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Teléfono</label>
            <input
              type="tel"
              className={styles.input}
              value={formData.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="Número de teléfono"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email</label>
            <input
              type="email"
              className={styles.input}
              value={formData.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Encargado</label>
            <input
              type="text"
              className={styles.input}
              value={formData.manager || ''}
              onChange={(e) => handleChange('manager', e.target.value)}
              placeholder="Nombre del encargado"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Estado</label>
            <select
              className={styles.select}
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value as 'active' | 'inactive')}
            >
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
          </div>

          <div className={styles.formGroupFull}>
            <label className={styles.label}>Notas</label>
            <textarea
              className={styles.textarea}
              value={formData.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={3}
              placeholder="Observaciones adicionales..."
            />
          </div>
        </div>

        <div className={styles.formActions}>
          {onCancel && (
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onCancel}
            >
              <X size={16} />
              Cancelar
            </button>
          )}
          <button type="submit" className={styles.submitButton}>
            <Save size={16} />
            {warehouse?.id ? 'Guardar Cambios' : 'Crear Almacén'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default WarehouseForm;

