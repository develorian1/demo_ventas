"use client";

import React from 'react';
import { CheckCircle } from 'lucide-react';
import styles from './OrderSummary.module.css';

interface OrderSummaryProps {
  subtotal: number;
  discounts: number;
  taxes: number;
  shipping: number;
  total: number;
  itemsCount: number;
  onConfirm?: () => void;
  canConfirm?: boolean;
  currency?: string;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  subtotal,
  discounts,
  taxes,
  shipping,
  total,
  itemsCount,
  onConfirm,
  canConfirm = true,
  currency = 'EUR',
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency,
    }).format(price);
  };

  return (
    <div className={styles.summaryContainer}>
      <h3 className={styles.sectionTitle}>Resumen y Confirmación</h3>
      
      <div className={styles.summaryContent}>
        <div className={styles.summaryInfo}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Items:</span>
            <span className={styles.infoValue}>{itemsCount}</span>
          </div>
        </div>

        <div className={styles.summaryDivider}></div>

        <div className={styles.summaryList}>
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Subtotal:</span>
            <span className={styles.summaryValue}>{formatPrice(subtotal)}</span>
          </div>
          
          {discounts > 0 && (
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Descuentos:</span>
              <span className={`${styles.summaryValue} ${styles.discountValue}`}>
                -{formatPrice(discounts)}
              </span>
            </div>
          )}
          
          <div className={styles.summaryRow}>
            <span className={styles.summaryLabel}>Impuestos:</span>
            <span className={styles.summaryValue}>{formatPrice(taxes)}</span>
          </div>
          
          {shipping > 0 && (
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Envío:</span>
              <span className={styles.summaryValue}>{formatPrice(shipping)}</span>
            </div>
          )}
          
          <div className={styles.summaryDivider}></div>
          
          <div className={styles.summaryRowTotal}>
            <span className={styles.summaryLabelTotal}>Total:</span>
            <span className={styles.summaryValueTotal}>{formatPrice(total)}</span>
          </div>
        </div>

        {onConfirm && (
          <button
            className={`${styles.confirmButton} ${!canConfirm ? styles.confirmButtonDisabled : ''}`}
            onClick={onConfirm}
            disabled={!canConfirm}
          >
            <CheckCircle size={20} />
            Confirmar Orden
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderSummary;

