"use client";

import React, { ReactNode } from 'react';
import { Edit } from 'lucide-react';
import styles from './QuickActions.module.css';

interface QuickAction {
  icon: ReactNode;
  label: string;
  color?: string;
}

interface QuickActionsProps {
  actions: QuickAction[];
}

const QuickActions: React.FC<QuickActionsProps> = ({ actions }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Accesos Rápidos</h2>
        <Edit size={20} style={{ color: 'var(--text-secondary)' }} />
      </div>
      <div className={styles.quickActionsGrid}>
        {actions.map((action, index) => (
          <button key={index} className={styles.quickActionButton}>
            <div className={styles.quickActionIcon}>
              {action.icon}
            </div>
            <span className={styles.quickActionLabel}>{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;

