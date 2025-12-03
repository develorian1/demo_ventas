"use client";

import React from 'react';
import styles from './EmisorData.module.css';

export interface EmisorDataData {
  razonSocial: string;
  rfc: string;
  regimenFiscal: string;
  direccion: string;
  codigoPostal: string;
  ciudad: string;
  estado: string;
  pais: string;
}

interface EmisorDataProps {
  data?: EmisorDataData;
  onChange?: (data: EmisorDataData) => void;
  readOnly?: boolean;
}

const EmisorData: React.FC<EmisorDataProps> = ({
  data,
  onChange,
  readOnly = false,
}) => {
  const defaultData: EmisorDataData = {
    razonSocial: '',
    rfc: '',
    regimenFiscal: '',
    direccion: '',
    codigoPostal: '',
    ciudad: '',
    estado: '',
    pais: 'México',
  };

  const currentData = data || defaultData;

  const handleChange = (field: keyof EmisorDataData, value: string) => {
    if (!readOnly && onChange) {
      onChange({ ...currentData, [field]: value });
    }
  };

  return (
    <div className={styles.emisorContainer}>
      <h3 className={styles.sectionTitle}>Datos del Emisor</h3>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Razón Social</label>
          <input
            type="text"
            className={styles.input}
            value={currentData.razonSocial}
            onChange={(e) => handleChange('razonSocial', e.target.value)}
            readOnly={readOnly}
            placeholder="Nombre de la empresa"
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>RFC</label>
          <input
            type="text"
            className={styles.input}
            value={currentData.rfc}
            onChange={(e) => handleChange('rfc', e.target.value.toUpperCase())}
            readOnly={readOnly}
            placeholder="RFC123456789"
            maxLength={13}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Régimen Fiscal</label>
          <select
            className={styles.select}
            value={currentData.regimenFiscal}
            onChange={(e) => handleChange('regimenFiscal', e.target.value)}
            disabled={readOnly}
          >
            <option value="">Seleccionar régimen</option>
            <option value="601">General de Ley Personas Morales</option>
            <option value="603">Personas Morales con Fines no Lucrativos</option>
            <option value="605">Sueldos y Salarios e Ingresos Asimilados a Salarios</option>
            <option value="606">Arrendamiento</option>
            <option value="608">Demás ingresos</option>
            <option value="610">Residentes en el Extranjero sin Establecimiento Permanente en México</option>
            <option value="611">Ingresos por Dividendos</option>
            <option value="612">Personas Físicas con Actividades Empresariales y Profesionales</option>
            <option value="616">Sin obligaciones fiscales</option>
          </select>
        </div>
        <div className={styles.formGroupFull}>
          <label className={styles.label}>Dirección</label>
          <input
            type="text"
            className={styles.input}
            value={currentData.direccion}
            onChange={(e) => handleChange('direccion', e.target.value)}
            readOnly={readOnly}
            placeholder="Calle y número"
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Código Postal</label>
          <input
            type="text"
            className={styles.input}
            value={currentData.codigoPostal}
            onChange={(e) => handleChange('codigoPostal', e.target.value)}
            readOnly={readOnly}
            placeholder="00000"
            maxLength={5}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Ciudad</label>
          <input
            type="text"
            className={styles.input}
            value={currentData.ciudad}
            onChange={(e) => handleChange('ciudad', e.target.value)}
            readOnly={readOnly}
            placeholder="Ciudad"
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Estado</label>
          <input
            type="text"
            className={styles.input}
            value={currentData.estado}
            onChange={(e) => handleChange('estado', e.target.value)}
            readOnly={readOnly}
            placeholder="Estado"
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>País</label>
          <input
            type="text"
            className={styles.input}
            value={currentData.pais}
            onChange={(e) => handleChange('pais', e.target.value)}
            readOnly={readOnly}
          />
        </div>
      </div>
    </div>
  );
};

export default EmisorData;

