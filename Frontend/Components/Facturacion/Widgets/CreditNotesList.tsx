"use client";

import React from 'react';
import { Eye, Download, FileText } from 'lucide-react';
import styles from './CreditNotesList.module.css';

export interface CreditNote {
  id: string;
  folio: string;
  facturaOriginal: string;
  cliente: string;
  fecha: string;
  monto: number;
  motivo: string;
  estado: 'pendiente' | 'aplicada' | 'cancelada';
}

interface CreditNotesListProps {
  creditNotes: CreditNote[];
  onView?: (creditNote: CreditNote) => void;
  onDownload?: (creditNote: CreditNote) => void;
  loading?: boolean;
}

const CreditNotesList: React.FC<CreditNotesListProps> = ({
  creditNotes,
  onView,
  onDownload,
  loading = false,
}) => {
  const getStatusBadge = (status: CreditNote['estado']) => {
    const statusConfig = {
      pendiente: { label: 'Pendiente', className: styles.statusPendiente },
      aplicada: { label: 'Aplicada', className: styles.statusAplicada },
      cancelada: { label: 'Cancelada', className: styles.statusCancelada },
    };

    const config = statusConfig[status] || statusConfig.pendiente;
    return (
      <span className={`${styles.statusBadge} ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingState}>
          <p>Cargando notas de crédito...</p>
        </div>
      </div>
    );
  }

  if (creditNotes.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <FileText size={48} className={styles.emptyIcon} />
          <p>No se encontraron notas de crédito</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.tableHeader}>Folio</th>
              <th className={styles.tableHeader}>Factura Original</th>
              <th className={styles.tableHeader}>Cliente</th>
              <th className={styles.tableHeader}>Fecha</th>
              <th className={styles.tableHeader}>Monto</th>
              <th className={styles.tableHeader}>Motivo</th>
              <th className={styles.tableHeader}>Estado</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {creditNotes.map((creditNote) => (
              <tr key={creditNote.id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <span className={styles.folio}>{creditNote.folio}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.facturaLink}>{creditNote.facturaOriginal}</span>
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.clienteName}>{creditNote.cliente}</div>
                </td>
                <td className={styles.tableCell}>{formatDate(creditNote.fecha)}</td>
                <td className={styles.tableCell}>
                  <span className={styles.monto}>{formatCurrency(creditNote.monto)}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.motivo}>{creditNote.motivo}</span>
                </td>
                <td className={styles.tableCell}>
                  {getStatusBadge(creditNote.estado)}
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.actions}>
                    <button
                      className={styles.actionButton}
                      onClick={() => onView?.(creditNote)}
                      title="Ver nota de crédito"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className={styles.actionButton}
                      onClick={() => onDownload?.(creditNote)}
                      title="Descargar"
                    >
                      <Download size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CreditNotesList;

