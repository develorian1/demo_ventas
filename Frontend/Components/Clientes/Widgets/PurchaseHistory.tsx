"use client";

import React from 'react';
import { Eye } from 'lucide-react';
import styles from './PurchaseHistory.module.css';

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  total: number;
  status: string;
}

export interface PurchaseHistoryData {
  orders: Order[];
}

interface PurchaseHistoryProps {
  data: PurchaseHistoryData;
  onViewOrder?: (order: Order) => void;
}

const PurchaseHistory: React.FC<PurchaseHistoryProps> = ({ 
  data, 
  onViewOrder 
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  return (
    <div className={styles.widget}>
      <h3 className={styles.widgetTitle}>Historial de Compras</h3>
      {data.orders.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No hay órdenes registradas</p>
        </div>
      ) : (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.tableHeader}>Número de Orden</th>
                <th className={styles.tableHeader}>Fecha</th>
                <th className={styles.tableHeader}>Total</th>
                <th className={styles.tableHeader}>Estado</th>
                <th className={styles.tableHeader}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {data.orders.map((order) => (
                <tr key={order.id} className={styles.tableRow}>
                  <td className={styles.tableCell}>
                    <span className={styles.orderNumber}>{order.orderNumber}</span>
                  </td>
                  <td className={styles.tableCell}>{formatDate(order.date)}</td>
                  <td className={styles.tableCell}>
                    <span className={styles.total}>{formatPrice(order.total)}</span>
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.statusBadge}>{order.status}</span>
                  </td>
                  <td className={styles.tableCell}>
                    {onViewOrder && (
                      <button
                        className={styles.viewButton}
                        onClick={() => onViewOrder(order)}
                        title="Ver orden"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PurchaseHistory;

