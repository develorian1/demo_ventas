"use client";

import styles from './SalesSummaryCard.module.css';

interface SalesSummaryCardProps {
  label: string;
  value: string | number;
}

export default function SalesSummaryCard({
  label,
  value,
}: SalesSummaryCardProps) {
  return (
    <div className={styles.summaryCard}>
      <div className={styles.summaryCardContent}>
        <p className={styles.summaryCardLabel}>{label}</p>
        <p className={styles.summaryCardValue}>{value}</p>
      </div>
    </div>
  );
}

