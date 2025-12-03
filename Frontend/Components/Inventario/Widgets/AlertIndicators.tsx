"use client";

import React from 'react';
import { AlertTriangle, Package } from 'lucide-react';
import styles from './AlertIndicators.module.css';

export interface LowStockAlert {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  warehouseName: string;
  currentStock: number;
  minStock: number;
  unit: string;
}

interface AlertIndicatorsProps {
  alerts: LowStockAlert[];
  onViewProduct?: (alert: LowStockAlert) => void;
}

const AlertIndicators: React.FC<AlertIndicatorsProps> = ({
  alerts,
  onViewProduct,
}) => {
  if (alerts.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <AlertTriangle size={20} className={styles.icon} />
          <h3 className={styles.title}>Indicadores de Alerta</h3>
        </div>
        <div className={styles.emptyState}>
          <Package size={32} />
          <p>No hay productos bajo mínimo</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <AlertTriangle size={20} className={styles.alertIcon} />
        <h3 className={styles.title}>Productos Bajo Mínimo</h3>
        <span className={styles.badge}>{alerts.length}</span>
      </div>
      <div className={styles.alertsList}>
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={styles.alertItem}
            onClick={() => onViewProduct?.(alert)}
          >
            <div className={styles.alertContent}>
              <div className={styles.productInfo}>
                <span className={styles.productName}>{alert.productName}</span>
                <span className={styles.sku}>{alert.sku}</span>
              </div>
              <div className={styles.stockInfo}>
                <span className={styles.warehouse}>{alert.warehouseName}</span>
                <div className={styles.stockLevel}>
                  <span className={styles.currentStock}>
                    {alert.currentStock} {alert.unit}
                  </span>
                  <span className={styles.separator}>/</span>
                  <span className={styles.minStock}>
                    Mín: {alert.minStock} {alert.unit}
                  </span>
                </div>
              </div>
            </div>
            <div className={styles.alertBadge}>
              <AlertTriangle size={14} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertIndicators;

