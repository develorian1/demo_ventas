"use client";

import React from 'react';
import { FileText, Cloud } from 'lucide-react';
import styles from './TimbradoOptions.module.css';

export type TimbradoType = 'cfdi' | 'local';

interface TimbradoOptionsProps {
  selectedType?: TimbradoType;
  onTypeChange?: (type: TimbradoType) => void;
  readOnly?: boolean;
}

const TimbradoOptions: React.FC<TimbradoOptionsProps> = ({
  selectedType = 'cfdi',
  onTypeChange,
  readOnly = false,
}) => {
  return (
    <div className={styles.timbradoContainer}>
      <h3 className={styles.sectionTitle}>Opciones de Timbrado</h3>
      <div className={styles.optionsGrid}>
        <button
          className={`${styles.optionCard} ${selectedType === 'cfdi' ? styles.optionCardActive : ''}`}
          onClick={() => !readOnly && onTypeChange?.('cfdi')}
          disabled={readOnly}
        >
          <Cloud size={32} className={styles.optionIcon} />
          <h4 className={styles.optionTitle}>CFDI</h4>
          <p className={styles.optionDescription}>
            Comprobante Fiscal Digital por Internet. Timbrado electrónico con SAT.
          </p>
          {selectedType === 'cfdi' && (
            <span className={styles.selectedBadge}>Seleccionado</span>
          )}
        </button>
        <button
          className={`${styles.optionCard} ${selectedType === 'local' ? styles.optionCardActive : ''}`}
          onClick={() => !readOnly && onTypeChange?.('local')}
          disabled={readOnly}
        >
          <FileText size={32} className={styles.optionIcon} />
          <h4 className={styles.optionTitle}>Formato Local</h4>
          <p className={styles.optionDescription}>
            Generar factura en formato local sin timbrado electrónico.
          </p>
          {selectedType === 'local' && (
            <span className={styles.selectedBadge}>Seleccionado</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default TimbradoOptions;

