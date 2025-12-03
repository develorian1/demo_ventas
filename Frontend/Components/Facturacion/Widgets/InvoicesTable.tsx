"use client";

import React from 'react';
import { Eye, Download, Send, MoreVertical, FileText } from 'lucide-react';
import styles from './InvoicesTable.module.css';

export interface Invoice {
  id: string;
  folio: string;
  cliente: string;
  rfc: string;
  fecha: string;
  monto: number;
  estado: 'pendiente' | 'pagada' | 'cancelada' | 'vencida';
  uuid?: string;
}

interface InvoicesTableProps {
  invoices: Invoice[];
  onView?: (invoice: Invoice) => void;
  onDownload?: (invoice: Invoice) => void;
  onResend?: (invoice: Invoice) => void;
  loading?: boolean;
}

const InvoicesTable: React.FC<InvoicesTableProps> = ({
  invoices,
  onView,
  onDownload,
  onResend,
  loading = false,
}) => {
  const getStatusBadge = (status: Invoice['estado']) => {
    const statusConfig = {
      pendiente: { label: 'Pendiente', className: styles.statusPendiente },
      pagada: { label: 'Pagada', className: styles.statusPagada },
      cancelada: { label: 'Cancelada', className: styles.statusCancelada },
      vencida: { label: 'Vencida', className: styles.statusVencida },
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
      <div className={styles.tableContainer}>
        <div className={styles.loadingState}>
          <p>Cargando facturas...</p>
        </div>
      </div>
    );
  }

  if (invoices.length === 0) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.emptyState}>
          <FileText size={48} className={styles.emptyIcon} />
          <p>No se encontraron facturas</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.tableHeader}>Folio</th>
              <th className={styles.tableHeader}>Cliente</th>
              <th className={styles.tableHeader}>RFC</th>
              <th className={styles.tableHeader}>Fecha</th>
              <th className={styles.tableHeader}>Monto</th>
              <th className={styles.tableHeader}>Estado</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <span className={styles.folio}>{invoice.folio}</span>
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.clienteName}>{invoice.cliente}</div>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.rfc}>{invoice.rfc}</span>
                </td>
                <td className={styles.tableCell}>{formatDate(invoice.fecha)}</td>
                <td className={styles.tableCell}>
                  <span className={styles.monto}>{formatCurrency(invoice.monto)}</span>
                </td>
                <td className={styles.tableCell}>
                  {getStatusBadge(invoice.estado)}
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.actions}>
                    <button
                      className={styles.actionButton}
                      onClick={() => onView?.(invoice)}
                      title="Ver factura"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className={styles.actionButton}
                      onClick={() => onDownload?.(invoice)}
                      title="Descargar"
                    >
                      <Download size={16} />
                    </button>
                    {invoice.estado === 'pendiente' && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onResend?.(invoice)}
                        title="Reenviar"
                      >
                        <Send size={16} />
                      </button>
                    )}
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

export default InvoicesTable;

