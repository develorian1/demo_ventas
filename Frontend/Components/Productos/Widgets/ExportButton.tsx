"use client";

import React from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import styles from './ExportButton.module.css';

export type ExportFormat = 'excel' | 'csv';

interface ExportButtonProps {
  onExport?: (format: ExportFormat) => void;
  disabled?: boolean;
}

const ExportButton: React.FC<ExportButtonProps> = ({ 
  onExport, 
  disabled = false 
}) => {
  const handleExport = (format: ExportFormat) => {
    if (!disabled && onExport) {
      onExport(format);
    }
  };

  return (
    <div className={styles.exportContainer}>
      <div className={styles.exportButtonGroup}>
        <button
          className={`${styles.exportButton} ${styles.excelButton}`}
          onClick={() => handleExport('excel')}
          disabled={disabled}
          title="Exportar a Excel"
        >
          <FileSpreadsheet size={18} />
          <span>Excel</span>
        </button>
        <button
          className={`${styles.exportButton} ${styles.csvButton}`}
          onClick={() => handleExport('csv')}
          disabled={disabled}
          title="Exportar a CSV"
        >
          <FileText size={18} />
          <span>CSV</span>
        </button>
      </div>
    </div>
  );
};

export default ExportButton;




