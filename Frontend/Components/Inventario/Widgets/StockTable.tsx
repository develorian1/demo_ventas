"use client";

import React from 'react';
import { Eye, AlertTriangle } from 'lucide-react';
import styles from './StockTable.module.css';

export interface StockItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  warehouseId: string;
  warehouseName: string;
  quantity: number;
  minQuantity: number;
  maxQuantity: number;
  unit: string;
  location?: string;
}

interface StockTableProps {
  stockItems: StockItem[];
  onView?: (item: StockItem) => void;
  loading?: boolean;
}

const StockTable: React.FC<StockTableProps> = ({
  stockItems,
  onView,
  loading = false,
}) => {
  const getStockStatus = (item: StockItem) => {
    if (item.quantity === 0) {
      return { label: 'Sin Stock', className: styles.statusOutOfStock, icon: <AlertTriangle size={14} /> };
    }
    if (item.quantity <= item.minQuantity) {
      return { label: 'Stock Bajo', className: styles.statusLowStock, icon: <AlertTriangle size={14} /> };
    }
    return { label: 'En Stock', className: styles.statusInStock, icon: null };
  };

  if (loading) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.loadingState}>
          <p>Cargando existencias...</p>
        </div>
      </div>
    );
  }

  if (stockItems.length === 0) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.emptyState}>
          <p>No se encontraron existencias</p>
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
              <th className={styles.tableHeader}>Producto</th>
              <th className={styles.tableHeader}>SKU</th>
              <th className={styles.tableHeader}>Almacén</th>
              <th className={styles.tableHeader}>Ubicación</th>
              <th className={styles.tableHeader}>Cantidad</th>
              <th className={styles.tableHeader}>Mínimo</th>
              <th className={styles.tableHeader}>Máximo</th>
              <th className={styles.tableHeader}>Estado</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {stockItems.map((item) => {
              const status = getStockStatus(item);
              return (
                <tr key={item.id} className={styles.tableRow}>
                  <td className={styles.tableCell}>
                    <div className={styles.productName}>{item.productName}</div>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.sku}>{item.sku}</span>
                  </td>
                  <td className={styles.tableCell}>{item.warehouseName}</td>
                  <td className={styles.tableCell}>
                    {item.location || <span className={styles.noLocation}>-</span>}
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.quantity}>
                      {item.quantity} {item.unit}
                    </span>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.minMax}>{item.minQuantity}</span>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.minMax}>{item.maxQuantity}</span>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={`${styles.statusBadge} ${status.className}`}>
                      {status.icon}
                      {status.label}
                    </span>
                  </td>
                  <td className={styles.tableCell}>
                    <div className={styles.actions}>
                      {onView && (
                        <button
                          className={styles.actionButton}
                          onClick={() => onView(item)}
                          title="Ver detalles"
                        >
                          <Eye size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StockTable;

