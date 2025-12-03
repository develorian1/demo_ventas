"use client";

import React from 'react';
import styles from './FinancialSummary.module.css';

interface FinancialSummaryProps {
  subtotal: number;
  discounts: number;
  taxes: number;
  shipping: number;
  total: number;
  currency?: string;
}

const FinancialSummary: React.FC<FinancialSummaryProps> = ({
  subtotal,
  discounts,
  taxes,
  shipping,
  total,
  currency = 'EUR',
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency,
    }).format(price);
  };

  return (
    <div className={styles.financialSummaryContainer}>
      <h3 className={styles.sectionTitle}>Resumen Financiero</h3>
      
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
    </div>
  );
};

export default FinancialSummary;

