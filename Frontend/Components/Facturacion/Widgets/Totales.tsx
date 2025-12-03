"use client";

import React from 'react';
import styles from './Totales.module.css';

export interface TotalesData {
  subtotal: number;
  descuento: number;
  impuestos: number;
  total: number;
}

interface TotalesProps {
  data: TotalesData;
  readOnly?: boolean;
}

const Totales: React.FC<TotalesProps> = ({
  data,
  readOnly = false,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  };

  return (
    <div className={styles.totalesContainer}>
      <h3 className={styles.sectionTitle}>Totales</h3>
      <div className={styles.totalesGrid}>
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Subtotal:</span>
          <span className={styles.totalValue}>{formatCurrency(data.subtotal)}</span>
        </div>
        {data.descuento > 0 && (
          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Descuento:</span>
            <span className={styles.totalValueDiscount}>-{formatCurrency(data.descuento)}</span>
          </div>
        )}
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Impuestos:</span>
          <span className={styles.totalValue}>{formatCurrency(data.impuestos)}</span>
        </div>
        <div className={styles.totalRowFinal}>
          <span className={styles.totalLabelFinal}>Total:</span>
          <span className={styles.totalValueFinal}>{formatCurrency(data.total)}</span>
        </div>
      </div>
    </div>
  );
};

export default Totales;

