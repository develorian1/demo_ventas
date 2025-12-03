"use client";

import React, { useState } from 'react';
import { Search, User } from 'lucide-react';
import styles from './ReceptorData.module.css';

export interface ReceptorDataData {
  razonSocial: string;
  rfc: string;
  usoCFDI: string;
  direccion: string;
  codigoPostal: string;
  ciudad: string;
  estado: string;
  pais: string;
  email: string;
}

interface ReceptorDataProps {
  data?: ReceptorDataData;
  onChange?: (data: ReceptorDataData) => void;
  readOnly?: boolean;
}

const ReceptorData: React.FC<ReceptorDataProps> = ({
  data,
  onChange,
  readOnly = false,
}) => {
  const [showSearch, setShowSearch] = useState(false);
  
  const defaultData: ReceptorDataData = {
    razonSocial: '',
    rfc: '',
    usoCFDI: '',
    direccion: '',
    codigoPostal: '',
    ciudad: '',
    estado: '',
    pais: 'México',
    email: '',
  };

  const currentData = data || defaultData;

  const handleChange = (field: keyof ReceptorDataData, value: string) => {
    if (!readOnly && onChange) {
      onChange({ ...currentData, [field]: value });
    }
  };

  const handleSearchClient = () => {
    // TODO: Implement client search
    setShowSearch(true);
  };

  return (
    <div className={styles.receptorContainer}>
      <div className={styles.header}>
        <h3 className={styles.sectionTitle}>Datos del Receptor</h3>
        <button
          className={styles.searchButton}
          onClick={handleSearchClient}
          disabled={readOnly}
          title="Buscar cliente"
        >
          <Search size={18} />
          Buscar Cliente
        </button>
      </div>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Razón Social / Nombre</label>
          <input
            type="text"
            className={styles.input}
            value={currentData.razonSocial}
            onChange={(e) => handleChange('razonSocial', e.target.value)}
            readOnly={readOnly}
            placeholder="Nombre del cliente"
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
          <label className={styles.label}>Uso de CFDI</label>
          <select
            className={styles.select}
            value={currentData.usoCFDI}
            onChange={(e) => handleChange('usoCFDI', e.target.value)}
            disabled={readOnly}
          >
            <option value="">Seleccionar uso</option>
            <option value="G01">Adquisición de mercancías</option>
            <option value="G02">Devoluciones, descuentos o bonificaciones</option>
            <option value="G03">Gastos en general</option>
            <option value="I01">Construcciones</option>
            <option value="I02">Mobilario y equipo de oficina por inversiones</option>
            <option value="I03">Equipo de transporte</option>
            <option value="I04">Equipo de computo y accesorios</option>
            <option value="I05">Dados, troqueles, moldes, matrices y herramental</option>
            <option value="I06">Comunicaciones telefónicas</option>
            <option value="I07">Comunicaciones satelitales</option>
            <option value="I08">Otra maquinaria y equipo</option>
            <option value="D01">Honorarios médicos, dentales y gastos hospitalarios</option>
            <option value="D02">Gastos médicos por incapacidad o discapacidad</option>
            <option value="D03">Gastos funerales</option>
            <option value="D04">Donativos</option>
            <option value="D05">Intereses reales efectivamente pagados por créditos hipotecarios</option>
            <option value="D06">Aportaciones voluntarias al SAR</option>
            <option value="D07">Primas por seguros de gastos médicos</option>
            <option value="D08">Gastos de transportación escolar obligatoria</option>
            <option value="D09">Depósitos en cuentas para el ahorro</option>
            <option value="D10">Pagos por servicios educativos</option>
            <option value="P01">Por definir</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Email</label>
          <input
            type="email"
            className={styles.input}
            value={currentData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            readOnly={readOnly}
            placeholder="cliente@ejemplo.com"
          />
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

export default ReceptorData;

