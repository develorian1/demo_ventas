"use client";

import React from 'react';
import { UserPlus, Repeat, UserX } from 'lucide-react';
import styles from './SegmentIndicators.module.css';

interface SegmentIndicatorsProps {
  nuevo?: number;
  recurrente?: number;
  inactivo?: number;
}

const SegmentIndicators: React.FC<SegmentIndicatorsProps> = ({
  nuevo = 0,
  recurrente = 0,
  inactivo = 0,
}) => {
  return (
    <div className={styles.indicatorsContainer}>
      <div className={styles.indicatorCard}>
        <div className={styles.indicatorIcon}>
          <UserPlus size={24} className={styles.iconNew} />
        </div>
        <div className={styles.indicatorContent}>
          <div className={styles.indicatorLabel}>Nuevo</div>
          <div className={styles.indicatorValue}>{nuevo}</div>
        </div>
      </div>

      <div className={styles.indicatorCard}>
        <div className={styles.indicatorIcon}>
          <Repeat size={24} className={styles.iconRecurring} />
        </div>
        <div className={styles.indicatorContent}>
          <div className={styles.indicatorLabel}>Recurrente</div>
          <div className={styles.indicatorValue}>{recurrente}</div>
        </div>
      </div>

      <div className={styles.indicatorCard}>
        <div className={styles.indicatorIcon}>
          <UserX size={24} className={styles.iconInactive} />
        </div>
        <div className={styles.indicatorContent}>
          <div className={styles.indicatorLabel}>Inactivo</div>
          <div className={styles.indicatorValue}>{inactivo}</div>
        </div>
      </div>
    </div>
  );
};

export default SegmentIndicators;

