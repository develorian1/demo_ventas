"use client";

import React from 'react';
import { Edit, Trash2, Eye, MoreVertical } from 'lucide-react';
import styles from './ServicesTable.module.css';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  status: 'active' | 'inactive';
}

interface ServicesTableProps {
  services: Service[];
  onEdit?: (service: Service) => void;
  onDelete?: (service: Service) => void;
  onView?: (service: Service) => void;
  loading?: boolean;
}

const ServicesTable: React.FC<ServicesTableProps> = ({
  services,
  onEdit,
  onDelete,
  onView,
  loading = false,
}) => {
  const getStatusBadge = (status: Service['status']) => {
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

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
  };

  if (loading) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.loadingState}>
          <p>Cargando servicios...</p>
        </div>
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.emptyState}>
          <p>No se encontraron servicios</p>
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
              <th className={styles.tableHeader}>Descripción</th>
              <th className={styles.tableHeader}>Precio</th>
              <th className={styles.tableHeader}>Duración</th>
              <th className={styles.tableHeader}>Estado</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <div className={styles.serviceName}>{service.name}</div>
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.serviceDescription}>
                    {service.description || 'Sin descripción'}
                  </div>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.price}>{formatPrice(service.price)}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.duration}>{formatDuration(service.duration)}</span>
                </td>
                <td className={styles.tableCell}>
                  {getStatusBadge(service.status)}
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.actions}>
                    {onView && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onView(service)}
                        title="Ver detalles"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onEdit(service)}
                        title="Editar"
                      >
                        <Edit size={16} />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        className={`${styles.actionButton} ${styles.deleteButton}`}
                        onClick={() => onDelete(service)}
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

export default ServicesTable;

