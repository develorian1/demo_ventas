"use client";

import React, { useState } from 'react';
import { Download, RefreshCw, X } from 'lucide-react';
import styles from './BulkActions.module.css';

export type ExportFormat = 'csv' | 'xlsx' | 'pdf';

interface BulkActionsProps {
  selectedCount: number;
  onStatusChange?: (status: string) => void;
  onExport?: (format: ExportFormat) => void;
  onClearSelection?: () => void;
}

const BulkActions: React.FC<BulkActionsProps> = ({
  selectedCount,
  onStatusChange,
  onExport,
  onClearSelection,
}) => {
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  if (selectedCount === 0) {
    return null;
  }

  const handleStatusChange = (status: string) => {
    onStatusChange?.(status);
    setShowStatusMenu(false);
  };

  const handleExport = (format: ExportFormat) => {
    onExport?.(format);
    setShowExportMenu(false);
  };

  return (
    <div className={styles.bulkActionsContainer}>
      <div className={styles.bulkActionsInfo}>
        <span className={styles.selectedCount}>
          {selectedCount} {selectedCount === 1 ? 'orden seleccionada' : 'órdenes seleccionadas'}
        </span>
        {onClearSelection && (
          <button className={styles.clearButton} onClick={onClearSelection}>
            <X size={16} />
            Limpiar
          </button>
        )}
      </div>

      <div className={styles.bulkActionsButtons}>
        {onStatusChange && (
          <div className={styles.dropdownWrapper}>
            <button
              className={styles.actionButton}
              onClick={() => {
                setShowStatusMenu(!showStatusMenu);
                setShowExportMenu(false);
              }}
            >
              <RefreshCw size={16} />
              Cambiar Estado
            </button>
            {showStatusMenu && (
              <div className={styles.dropdownMenu}>
                <button
                  className={styles.dropdownItem}
                  onClick={() => handleStatusChange('pending')}
                >
                  Pendiente
                </button>
                <button
                  className={styles.dropdownItem}
                  onClick={() => handleStatusChange('processing')}
                >
                  En Proceso
                </button>
                <button
                  className={styles.dropdownItem}
                  onClick={() => handleStatusChange('shipped')}
                >
                  Enviado
                </button>
                <button
                  className={styles.dropdownItem}
                  onClick={() => handleStatusChange('delivered')}
                >
                  Entregado
                </button>
                <button
                  className={styles.dropdownItem}
                  onClick={() => handleStatusChange('cancelled')}
                >
                  Cancelado
                </button>
              </div>
            )}
          </div>
        )}

        {onExport && (
          <div className={styles.dropdownWrapper}>
            <button
              className={styles.actionButton}
              onClick={() => {
                setShowExportMenu(!showExportMenu);
                setShowStatusMenu(false);
              }}
            >
              <Download size={16} />
              Exportar
            </button>
            {showExportMenu && (
              <div className={styles.dropdownMenu}>
                <button
                  className={styles.dropdownItem}
                  onClick={() => handleExport('csv')}
                >
                  Exportar a CSV
                </button>
                <button
                  className={styles.dropdownItem}
                  onClick={() => handleExport('xlsx')}
                >
                  Exportar a Excel
                </button>
                <button
                  className={styles.dropdownItem}
                  onClick={() => handleExport('pdf')}
                >
                  Exportar a PDF
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkActions;

