"use client";

import React from 'react';
import SalesSummaryCard from '../SalesSummaryCard/SalesSummaryCard';
import styles from './SalesSummary.module.css';

interface SalesSummaryProps {
  salesAmount: number;
  salesChange: number;
  salesPeriod: string;
  pendingOrdersCount: number;
  inventoryAlertsCount: number;
}

const SalesSummary: React.FC<SalesSummaryProps> = ({
  salesAmount,
  salesPeriod,
  pendingOrdersCount,
  inventoryAlertsCount,
}) => {
  return (
    <div className={styles.salesSummary}>
      <SalesSummaryCard
        label={`Ventas ${salesPeriod}`}
        value={`$${salesAmount.toLocaleString('es-ES')}`}
      />
      <SalesSummaryCard
        label="Órdenes Pendientes"
        value={pendingOrdersCount}
      />
      <SalesSummaryCard
        label="Alertas de Inventario"
        value={inventoryAlertsCount}
      />
    </div>
  );
};

export default SalesSummary;

