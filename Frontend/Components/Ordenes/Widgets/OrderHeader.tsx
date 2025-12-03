"use client";

import React from 'react';
import styles from './OrderHeader.module.css';

interface OrderHeaderProps {
  orderNumber: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

const OrderHeader: React.FC<OrderHeaderProps> = ({ orderNumber, date, status }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (status: OrderHeaderProps['status']) => {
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

  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerLeft}>
        <h2 className={styles.orderNumber}>Orden #{orderNumber}</h2>
        <p className={styles.orderDate}>{formatDate(date)}</p>
      </div>
      <div className={styles.headerRight}>
        {getStatusBadge(status)}
      </div>
    </div>
  );
};

export default OrderHeader;

