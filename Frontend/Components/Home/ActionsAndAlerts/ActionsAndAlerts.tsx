"use client";

import React, { ReactNode } from 'react';
import { Edit, AlertTriangle } from 'lucide-react';
import styles from './ActionsAndAlerts.module.css';
import quickActionsStyles from '../QuickActions/QuickActions.module.css';
import alertsStyles from '../LowInventoryAlerts/LowInventoryAlerts.module.css';

interface QuickAction {
  icon: ReactNode;
  label: string;
  color?: string;
}

interface InventoryAlert {
  product: string;
  stock: number;
  min: number;
  category: string;
}

interface ActionsAndAlertsProps {
  actions: QuickAction[];
  alerts: InventoryAlert[];
}

const ActionsAndAlerts: React.FC<ActionsAndAlertsProps> = ({ actions, alerts }) => {
  return (
    <div className={styles.card}>
      {/* Quick Actions Section */}
      <div className={styles.section}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Accesos Rápidos</h2>
          <Edit size={20} style={{ color: 'var(--text-secondary)' }} />
        </div>
        <div className={quickActionsStyles.quickActionsGrid}>
          {actions.map((action, index) => (
            <button key={index} className={quickActionsStyles.quickActionButton}>
              <div className={quickActionsStyles.quickActionIcon}>
                {action.icon}
              </div>
              <span className={quickActionsStyles.quickActionLabel}>{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Low Inventory Alerts Section */}
      <div className={styles.section}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Alertas de Inventario Bajo</h2>
          <AlertTriangle size={20} style={{ color: 'var(--color-warning)' }} />
        </div>
        <div className={alertsStyles.inventoryAlertsList}>
          {alerts.map((alert, index) => (
            <div key={index} className={alertsStyles.inventoryAlertItem}>
              <div className={alertsStyles.inventoryAlertHeader}>
                <p className={alertsStyles.inventoryAlertProduct}>{alert.product}</p>
                <span className={alertsStyles.inventoryAlertStock}>{alert.stock} unidades</span>
              </div>
              <p className={alertsStyles.inventoryAlertCategory}>{alert.category}</p>
              <div className={alertsStyles.inventoryAlertProgress}>
                <div 
                  className={alertsStyles.inventoryAlertProgressBar}
                  style={{ 
                    width: `${(alert.stock / alert.min) * 100}%`,
                    backgroundColor: 'var(--color-error)'
                  }}
                />
              </div>
              <p className={alertsStyles.inventoryAlertMin}>Mínimo recomendado: {alert.min}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActionsAndAlerts;

