"use client";

import React from 'react';
import { Eye, Edit, MoreVertical } from 'lucide-react';
import styles from './OrdersTable.module.css';

export interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  customerId: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  amount: number;
  items: number;
  paymentStatus: 'pending' | 'paid' | 'partial' | 'refunded';
}

interface OrdersTableProps {
  orders: Order[];
  onView?: (order: Order) => void;
  onEdit?: (order: Order) => void;
  selectedOrders?: string[];
  onSelectOrder?: (orderId: string) => void;
  onSelectAll?: (selected: boolean) => void;
  loading?: boolean;
}

const OrdersTable: React.FC<OrdersTableProps> = ({
  orders,
  onView,
  onEdit,
  selectedOrders = [],
  onSelectOrder,
  onSelectAll,
  loading = false,
}) => {
  const getStatusBadge = (status: Order['status']) => {
    const statusConfig = {
      pending: { label: 'Pendiente', className: styles.statusPending },
      processing: { label: 'En Proceso', className: styles.statusProcessing },
      shipped: { label: 'Enviado', className: styles.statusShipped },
      delivered: { label: 'Entregado', className: styles.statusDelivered },
      cancelled: { label: 'Cancelado', className: styles.statusCancelled },
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`${styles.statusBadge} ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const getPaymentStatusBadge = (status: Order['paymentStatus']) => {
    const statusConfig = {
      pending: { label: 'Pendiente', className: styles.paymentPending },
      paid: { label: 'Pagado', className: styles.paymentPaid },
      partial: { label: 'Parcial', className: styles.paymentPartial },
      refunded: { label: 'Reembolsado', className: styles.paymentRefunded },
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`${styles.paymentBadge} ${config.className}`}>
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const allSelected = orders.length > 0 && selectedOrders.length === orders.length;
  const someSelected = selectedOrders.length > 0 && selectedOrders.length < orders.length;

  if (loading) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.loadingState}>
          <p>Cargando órdenes...</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.emptyState}>
          <p>No se encontraron órdenes</p>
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
              {onSelectAll && (
                <th className={styles.tableHeader}>
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(input) => {
                      if (input) input.indeterminate = someSelected;
                    }}
                    onChange={(e) => onSelectAll(e.target.checked)}
                  />
                </th>
              )}
              <th className={styles.tableHeader}>Número</th>
              <th className={styles.tableHeader}>Cliente</th>
              <th className={styles.tableHeader}>Fecha</th>
              <th className={styles.tableHeader}>Estado</th>
              <th className={styles.tableHeader}>Monto</th>
              <th className={styles.tableHeader}>Items</th>
              <th className={styles.tableHeader}>Pago</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr 
                key={order.id} 
                className={`${styles.tableRow} ${selectedOrders.includes(order.id) ? styles.tableRowSelected : ''}`}
              >
                {onSelectOrder && (
                  <td className={styles.tableCell}>
                    <input
                      type="checkbox"
                      checked={selectedOrders.includes(order.id)}
                      onChange={() => onSelectOrder(order.id)}
                    />
                  </td>
                )}
                <td className={styles.tableCell}>
                  <span className={styles.orderNumber}>{order.orderNumber}</span>
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.customerName}>{order.customer}</div>
                </td>
                <td className={styles.tableCell}>{formatDate(order.date)}</td>
                <td className={styles.tableCell}>
                  {getStatusBadge(order.status)}
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.amount}>{formatPrice(order.amount)}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.itemsCount}>{order.items}</span>
                </td>
                <td className={styles.tableCell}>
                  {getPaymentStatusBadge(order.paymentStatus)}
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.actions}>
                    {onView && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onView(order)}
                        title="Ver detalles"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onEdit(order)}
                        title="Editar"
                      >
                        <Edit size={16} />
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

export default OrdersTable;

