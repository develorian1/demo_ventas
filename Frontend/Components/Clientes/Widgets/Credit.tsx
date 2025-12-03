"use client";

import React from 'react';
import { CreditCard } from 'lucide-react';
import styles from './Credit.module.css';

export interface CreditData {
  availableBalance: number;
  creditLimit: number;
  usedCredit: number;
}

interface CreditProps {
  data: CreditData;
  onChange?: (data: CreditData) => void;
  readOnly?: boolean;
}

const Credit: React.FC<CreditProps> = ({ 
  data, 
  onChange, 
  readOnly = false 
}) => {
  const creditUsage = data.creditLimit > 0 
    ? (data.usedCredit / data.creditLimit) * 100 
    : 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  };

  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <div className={styles.iconContainer}>
          <CreditCard size={24} className={styles.icon} />
        </div>
        <h3 className={styles.widgetTitle}>Crédito</h3>
      </div>

      <div className={styles.creditInfo}>
        <div className={styles.creditItem}>
          <span className={styles.label}>Saldo Disponible</span>
          <span className={styles.value}>{formatCurrency(data.availableBalance)}</span>
        </div>

        <div className={styles.creditItem}>
          <span className={styles.label}>Límite de Crédito</span>
          <span className={styles.value}>{formatCurrency(data.creditLimit)}</span>
        </div>

        <div className={styles.creditItem}>
          <span className={styles.label}>Crédito Utilizado</span>
          <span className={styles.value}>{formatCurrency(data.usedCredit)}</span>
        </div>
      </div>

      {data.creditLimit > 0 && (
        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <span className={styles.progressLabel}>Uso de Crédito</span>
            <span className={styles.progressPercentage}>{creditUsage.toFixed(1)}%</span>
          </div>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              style={{ width: `${Math.min(creditUsage, 100)}%` }}
            />
          </div>
        </div>
      )}

      {!readOnly && (
        <div className={styles.actions}>
          <button className={styles.actionButton}>
            Ajustar Límite
          </button>
          <button className={styles.actionButton}>
            Ver Historial
          </button>
        </div>
      )}
    </div>
  );
};

export default Credit;

