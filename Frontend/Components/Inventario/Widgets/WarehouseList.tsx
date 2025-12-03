"use client";

import React from 'react';
import { Warehouse, MapPin, Edit, Trash2, Eye } from 'lucide-react';
import styles from './WarehouseList.module.css';

export interface WarehouseItem {
  id: string;
  name: string;
  location?: string;
  address?: string;
  phone?: string;
  email?: string;
  manager?: string;
  productCount?: number;
  status: 'active' | 'inactive';
}

interface WarehouseListProps {
  warehouses: WarehouseItem[];
  onEdit?: (warehouse: WarehouseItem) => void;
  onDelete?: (warehouse: WarehouseItem) => void;
  onView?: (warehouse: WarehouseItem) => void;
  loading?: boolean;
}

const WarehouseList: React.FC<WarehouseListProps> = ({
  warehouses,
  onEdit,
  onDelete,
  onView,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingState}>
          <p>Cargando almacenes...</p>
        </div>
      </div>
    );
  }

  if (warehouses.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <Warehouse size={32} />
          <p>No se encontraron almacenes</p>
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
              <th className={styles.tableHeader}>Nombre</th>
              <th className={styles.tableHeader}>Ubicación</th>
              <th className={styles.tableHeader}>Dirección</th>
              <th className={styles.tableHeader}>Contacto</th>
              <th className={styles.tableHeader}>Productos</th>
              <th className={styles.tableHeader}>Estado</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {warehouses.map((warehouse) => (
              <tr key={warehouse.id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <div className={styles.warehouseName}>
                    <Warehouse size={16} className={styles.icon} />
                    {warehouse.name}
                  </div>
                </td>
                <td className={styles.tableCell}>
                  {warehouse.location ? (
                    <div className={styles.location}>
                      <MapPin size={14} />
                      {warehouse.location}
                    </div>
                  ) : (
                    <span className={styles.noData}>-</span>
                  )}
                </td>
                <td className={styles.tableCell}>
                  {warehouse.address || <span className={styles.noData}>-</span>}
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.contact}>
                    {warehouse.phone && <div>{warehouse.phone}</div>}
                    {warehouse.email && <div className={styles.email}>{warehouse.email}</div>}
                    {!warehouse.phone && !warehouse.email && (
                      <span className={styles.noData}>-</span>
                    )}
                  </div>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.productCount}>
                    {warehouse.productCount ?? 0}
                  </span>
                </td>
                <td className={styles.tableCell}>
                  <span
                    className={`${styles.statusBadge} ${
                      warehouse.status === 'active'
                        ? styles.statusActive
                        : styles.statusInactive
                    }`}
                  >
                    {warehouse.status === 'active' ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.actions}>
                    {onView && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onView(warehouse)}
                        title="Ver detalles"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onEdit(warehouse)}
                        title="Editar"
                      >
                        <Edit size={16} />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        className={`${styles.actionButton} ${styles.deleteButton}`}
                        onClick={() => onDelete(warehouse)}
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

export default WarehouseList;

