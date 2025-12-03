"use client";

import React from 'react';
import styles from './PageHeader.module.css';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  selectedPeriod: 'day' | 'week' | 'month';
  onPeriodChange: (period: 'day' | 'week' | 'month') => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  selectedPeriod,
  onPeriodChange,
}) => {
  return (
    <div className={styles.pageHeader}>
      <div className={styles.periodSelector}>
        {(['day', 'week', 'month'] as const).map((period) => (
          <button
            key={period}
            className={`${styles.periodButton} ${selectedPeriod === period ? styles.periodButtonActive : ''}`}
            onClick={() => onPeriodChange(period)}
          >
            {period === 'day' ? 'Día' : period === 'week' ? 'Semana' : 'Mes'}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PageHeader;

