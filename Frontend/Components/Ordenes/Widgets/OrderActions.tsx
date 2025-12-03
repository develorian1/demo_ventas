"use client";

import React from 'react';
import { FileText, Send, X, Download } from 'lucide-react';
import styles from './OrderActions.module.css';

interface OrderActionsProps {
  onInvoice?: () => void;
  onSend?: () => void;
  onCancel?: () => void;
  onExport?: () => void;
  canInvoice?: boolean;
  canSend?: boolean;
  canCancel?: boolean;
}

const OrderActions: React.FC<OrderActionsProps> = ({
  onInvoice,
  onSend,
  onCancel,
  onExport,
  canInvoice = true,
  canSend = true,
  canCancel = true,
}) => {
  return (
    <div className={styles.actionsContainer}>
      <h3 className={styles.sectionTitle}>Acciones</h3>
      
      <div className={styles.actionsGrid}>
        {onInvoice && canInvoice && (
          <button
            className={styles.actionButton}
            onClick={onInvoice}
          >
            <FileText size={18} />
            <span>Facturar</span>
          </button>
        )}

        {onSend && canSend && (
          <button
            className={styles.actionButton}
            onClick={onSend}
          >
            <Send size={18} />
            <span>Enviar</span>
          </button>
        )}

        {onCancel && canCancel && (
          <button
            className={`${styles.actionButton} ${styles.cancelButton}`}
            onClick={onCancel}
          >
            <X size={18} />
            <span>Cancelar</span>
          </button>
        )}

        {onExport && (
          <button
            className={styles.actionButton}
            onClick={onExport}
          >
            <Download size={18} />
            <span>Exportar</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderActions;

