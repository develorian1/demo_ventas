"use client";

import React from 'react';
import { CreditCard, CheckCircle, XCircle, Clock } from 'lucide-react';
import styles from './PaymentInfo.module.css';

interface PaymentInfoProps {
  method: string;
  status: 'pending' | 'paid' | 'partial' | 'refunded';
  transactionId?: string;
  paidAmount?: number;
  totalAmount?: number;
  paymentDate?: string;
}

const PaymentInfo: React.FC<PaymentInfoProps> = ({
  method,
  status,
  transactionId,
  paidAmount,
  totalAmount,
  paymentDate,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'paid':
        return <CheckCircle size={18} className={styles.statusIconPaid} />;
      case 'partial':
        return <Clock size={18} className={styles.statusIconPartial} />;
      case 'refunded':
        return <XCircle size={18} className={styles.statusIconRefunded} />;
      default:
        return <Clock size={18} className={styles.statusIconPending} />;
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case 'paid':
        return 'Pagado';
      case 'partial':
        return 'Pago Parcial';
      case 'refunded':
        return 'Reembolsado';
      default:
        return 'Pendiente';
    }
  };

  return (
    <div className={styles.paymentInfoContainer}>
      <h3 className={styles.sectionTitle}>
        <CreditCard size={18} />
        Información de Pago
      </h3>
      
      <div className={styles.paymentDetails}>
        <div className={styles.paymentRow}>
          <span className={styles.label}>Método:</span>
          <span className={styles.value}>{method}</span>
        </div>
        
        <div className={styles.paymentRow}>
          <span className={styles.label}>Estado:</span>
          <div className={styles.statusContainer}>
            {getStatusIcon()}
            <span className={styles.statusLabel}>{getStatusLabel()}</span>
          </div>
        </div>

        {transactionId && (
          <div className={styles.paymentRow}>
            <span className={styles.label}>ID de Transacción:</span>
            <span className={styles.value}>{transactionId}</span>
          </div>
        )}

        {paidAmount !== undefined && totalAmount !== undefined && (
          <div className={styles.paymentRow}>
            <span className={styles.label}>Monto Pagado:</span>
            <span className={styles.value}>
              {formatPrice(paidAmount)} / {formatPrice(totalAmount)}
            </span>
          </div>
        )}

        {paymentDate && (
          <div className={styles.paymentRow}>
            <span className={styles.label}>Fecha de Pago:</span>
            <span className={styles.value}>
              {new Date(paymentDate).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentInfo;

