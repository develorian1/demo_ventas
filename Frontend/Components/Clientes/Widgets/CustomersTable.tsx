"use client";

import React from 'react';
import { Edit, Trash2, Eye, MoreVertical } from 'lucide-react';
import styles from './CustomersTable.module.css';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  segment: 'nuevo' | 'recurrente' | 'inactivo';
  group?: string;
  status: 'active' | 'inactive';
}

interface CustomersTableProps {
  customers: Customer[];
  onEdit?: (customer: Customer) => void;
  onDelete?: (customer: Customer) => void;
  onView?: (customer: Customer) => void;
  loading?: boolean;
}

const CustomersTable: React.FC<CustomersTableProps> = ({
  customers,
  onEdit,
  onDelete,
  onView,
  loading = false,
}) => {
  const getStatusBadge = (status: Customer['status']) => {
    const statusConfig = {
      active: { label: 'Activo', className: styles.statusActive },
      inactive: { label: 'Inactivo', className: styles.statusInactive },
    };

    const config = statusConfig[status] || statusConfig.active;
    return (
      <span className={`${styles.statusBadge} ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const getSegmentBadge = (segment: Customer['segment']) => {
    const segmentConfig = {
      nuevo: { label: 'Nuevo', className: styles.segmentNew },
      recurrente: { label: 'Recurrente', className: styles.segmentRecurring },
      inactivo: { label: 'Inactivo', className: styles.segmentInactive },
    };

    const config = segmentConfig[segment] || segmentConfig.nuevo;
    return (
      <span className={`${styles.segmentBadge} ${config.className}`}>
        {config.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.loadingState}>
          <p>Cargando clientes...</p>
        </div>
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.emptyState}>
          <p>No se encontraron clientes</p>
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
              <th className={styles.tableHeader}>Nombre</th>
              <th className={styles.tableHeader}>Email</th>
              <th className={styles.tableHeader}>Teléfono</th>
              <th className={styles.tableHeader}>Segmento</th>
              <th className={styles.tableHeader}>Grupo</th>
              <th className={styles.tableHeader}>Estado</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <div className={styles.customerName}>{customer.name}</div>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.email}>{customer.email}</span>
                </td>
                <td className={styles.tableCell}>{customer.phone}</td>
                <td className={styles.tableCell}>
                  {getSegmentBadge(customer.segment)}
                </td>
                <td className={styles.tableCell}>
                  {customer.group || '-'}
                </td>
                <td className={styles.tableCell}>
                  {getStatusBadge(customer.status)}
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.actions}>
                    {onView && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onView(customer)}
                        title="Ver detalles"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onEdit(customer)}
                        title="Editar"
                      >
                        <Edit size={16} />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        className={`${styles.actionButton} ${styles.deleteButton}`}
                        onClick={() => onDelete(customer)}
                        title="Eliminar"
                      >
                        <Trash2 size={16} />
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

export default CustomersTable;

