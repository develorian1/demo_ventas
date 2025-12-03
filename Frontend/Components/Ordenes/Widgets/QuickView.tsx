"use client";

import React from 'react';
import { X } from 'lucide-react';
import { Order } from './OrdersTable';
import styles from './QuickView.module.css';

interface QuickViewProps {
  order: Order | null;
  onClose: () => void;
  onViewFull?: () => void;
}

const QuickView: React.FC<QuickViewProps> = ({ order, onClose, onViewFull }) => {
  if (!order) return null;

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
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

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

  return (
    <div className={styles.quickViewOverlay} onClick={onClose}>
      <div className={styles.quickViewPanel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.quickViewHeader}>
          <h3 className={styles.quickViewTitle}>Vista Rápida - {order.orderNumber}</h3>
          <button className={styles.closeButton} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.quickViewContent}>
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Información General</h4>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Cliente:</span>
                <span className={styles.infoValue}>{order.customer}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Fecha:</span>
                <span className={styles.infoValue}>{formatDate(order.date)}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Estado:</span>
                {getStatusBadge(order.status)}
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Monto Total:</span>
                <span className={styles.infoValue}>{formatPrice(order.amount)}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Items:</span>
                <span className={styles.infoValue}>{order.items}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Estado de Pago:</span>
                <span className={styles.infoValue}>{order.paymentStatus}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.quickViewFooter}>
          {onViewFull && (
            <button className={styles.viewFullButton} onClick={onViewFull}>
              Ver Detalle Completo
            </button>
          )}
          <button className={styles.closeButtonSecondary} onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickView;

