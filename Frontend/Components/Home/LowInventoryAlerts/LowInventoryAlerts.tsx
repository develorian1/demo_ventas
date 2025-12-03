"use client";

import React from 'react';
import { AlertTriangle } from 'lucide-react';
import styles from './LowInventoryAlerts.module.css';

interface InventoryAlert {
  product: string;
  stock: number;
  min: number;
  category: string;
}

interface LowInventoryAlertsProps {
  alerts: InventoryAlert[];
}

const LowInventoryAlerts: React.FC<LowInventoryAlertsProps> = ({ alerts }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Alertas de Inventario Bajo</h2>
        <AlertTriangle size={20} style={{ color: 'var(--color-warning)' }} />
      </div>
      <div className={styles.inventoryAlertsList}>
        {alerts.map((alert, index) => (
          <div key={index} className={styles.inventoryAlertItem}>
            <div className={styles.inventoryAlertHeader}>
              <p className={styles.inventoryAlertProduct}>{alert.product}</p>
              <span className={styles.inventoryAlertStock}>{alert.stock} unidades</span>
            </div>
            <p className={styles.inventoryAlertCategory}>{alert.category}</p>
            <div className={styles.inventoryAlertProgress}>
              <div 
                className={styles.inventoryAlertProgressBar}
                style={{ 
                  width: `${(alert.stock / alert.min) * 100}%`,
                  backgroundColor: 'var(--color-error)'
                }}
              />
            </div>
            <p className={styles.inventoryAlertMin}>Mínimo recomendado: {alert.min}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LowInventoryAlerts;

