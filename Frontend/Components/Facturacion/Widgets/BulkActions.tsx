"use client";

import React from 'react';
import { Download, Send, FileSpreadsheet, FileText } from 'lucide-react';
import styles from './BulkActions.module.css';

export type BulkActionType = 'export' | 'resend';

export type ExportFormat = 'excel' | 'csv' | 'pdf';

interface BulkActionsProps {
  selectedCount?: number;
  onExport?: (format: ExportFormat) => void;
  onResend?: () => void;
  disabled?: boolean;
}

const BulkActions: React.FC<BulkActionsProps> = ({
  selectedCount = 0,
  onExport,
  onResend,
  disabled = false,
}) => {
  const hasSelection = selectedCount > 0;

  const handleExport = (format: ExportFormat) => {
    if (!disabled && hasSelection && onExport) {
      onExport(format);
    }
  };

  const handleResend = () => {
    if (!disabled && hasSelection && onResend) {
      onResend();
    }
  };

  return (
    <div className={styles.bulkActionsContainer}>
      {hasSelection && (
        <div className={styles.selectionInfo}>
          <span className={styles.selectionCount}>
            {selectedCount} {selectedCount === 1 ? 'factura seleccionada' : 'facturas seleccionadas'}
          </span>
        </div>
      )}
      <div className={styles.actionsGroup}>
        <div className={styles.exportGroup}>
          <span className={styles.actionLabel}>Exportar:</span>
          <button
            className={`${styles.actionButton} ${styles.excelButton}`}
            onClick={() => handleExport('excel')}
            disabled={disabled || !hasSelection}
            title="Exportar a Excel"
          >
            <FileSpreadsheet size={18} />
            <span>Excel</span>
          </button>
          <button
            className={`${styles.actionButton} ${styles.csvButton}`}
            onClick={() => handleExport('csv')}
            disabled={disabled || !hasSelection}
            title="Exportar a CSV"
          >
            <FileText size={18} />
            <span>CSV</span>
          </button>
          <button
            className={`${styles.actionButton} ${styles.pdfButton}`}
            onClick={() => handleExport('pdf')}
            disabled={disabled || !hasSelection}
            title="Exportar a PDF"
          >
            <FileText size={18} />
            <span>PDF</span>
          </button>
        </div>
        <button
          className={`${styles.actionButton} ${styles.resendButton}`}
          onClick={handleResend}
          disabled={disabled || !hasSelection}
          title="Reenviar facturas seleccionadas"
        >
          <Send size={18} />
          <span>Reenviar</span>
        </button>
      </div>
    </div>
  );
};

export default BulkActions;

