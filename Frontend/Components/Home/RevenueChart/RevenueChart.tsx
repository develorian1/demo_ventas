"use client";

import React from 'react';
import { BarChart3 } from 'lucide-react';
import styles from './RevenueChart.module.css';

interface RevenueChartProps {
  selectedPeriod: 'day' | 'week' | 'month';
}

const RevenueChart: React.FC<RevenueChartProps> = ({ selectedPeriod }) => {
  const previousPeriodLabel = 
    selectedPeriod === 'day' ? 'Ayer' : 
    selectedPeriod === 'week' ? 'Semana pasada' : 
    'Mes pasado';
  
  const currentPeriodLabel = 
    selectedPeriod === 'day' ? 'Hoy' : 
    selectedPeriod === 'week' ? 'Esta semana' : 
    'Este mes';

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Ingresos vs Período Anterior</h2>
        <BarChart3 size={20} style={{ color: 'var(--text-secondary)' }} />
      </div>
      <div className={styles.chartContainer}>
        <div className={styles.chartPlaceholder}>
          <BarChart3 size={48} style={{ color: 'var(--text-muted)' }} />
          <p className={styles.chartPlaceholderText}>Gráfico de ingresos</p>
          <p className={styles.chartPlaceholderSubtext}>
            Comparación: {currentPeriodLabel} vs {previousPeriodLabel}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;

