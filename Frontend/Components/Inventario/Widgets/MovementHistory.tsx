"use client";

import React from 'react';
import { ArrowDownCircle, ArrowUpCircle, RotateCcw, Eye } from 'lucide-react';
import styles from './MovementHistory.module.css';

export interface Movement {
  id: string;
  type: 'entry' | 'exit' | 'adjustment' | 'transfer';
  productId: string;
  productName: string;
  sku: string;
  warehouseId: string;
  warehouseName: string;
  quantity: number;
  unit: string;
  date: string;
  userId?: string;
  userName?: string;
  reason?: string;
  reference?: string;
}

interface MovementHistoryProps {
  movements: Movement[];
  onView?: (movement: Movement) => void;
  loading?: boolean;
}

const MovementHistory: React.FC<MovementHistoryProps> = ({
  movements,
  onView,
  loading = false,
}) => {
  const getMovementIcon = (type: Movement['type']) => {
    switch (type) {
      case 'entry':
        return <ArrowDownCircle size={16} className={styles.iconEntry} />;
      case 'exit':
        return <ArrowUpCircle size={16} className={styles.iconExit} />;
      case 'adjustment':
        return <RotateCcw size={16} className={styles.iconAdjustment} />;
      case 'transfer':
        return <ArrowUpCircle size={16} className={styles.iconTransfer} />;
      default:
        return null;
    }
  };

  const getMovementLabel = (type: Movement['type']) => {
    switch (type) {
      case 'entry':
        return 'Entrada';
      case 'exit':
        return 'Salida';
      case 'adjustment':
        return 'Ajuste';
      case 'transfer':
        return 'Transferencia';
      default:
        return type;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingState}>
          <p>Cargando movimientos...</p>
        </div>
      </div>
    );
  }

  if (movements.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <p>No se encontraron movimientos</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.tableHeader}>Fecha</th>
              <th className={styles.tableHeader}>Tipo</th>
              <th className={styles.tableHeader}>Producto</th>
              <th className={styles.tableHeader}>SKU</th>
              <th className={styles.tableHeader}>Almacén</th>
              <th className={styles.tableHeader}>Cantidad</th>
              <th className={styles.tableHeader}>Usuario</th>
              <th className={styles.tableHeader}>Referencia</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {movements.map((movement) => (
              <tr key={movement.id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <span className={styles.date}>{formatDate(movement.date)}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.movementType}>
                    {getMovementIcon(movement.type)}
                    {getMovementLabel(movement.type)}
                  </span>
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.productName}>{movement.productName}</div>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.sku}>{movement.sku}</span>
                </td>
                <td className={styles.tableCell}>{movement.warehouseName}</td>
                <td className={styles.tableCell}>
                  <span className={styles.quantity}>
                    {movement.type === 'exit' ? '-' : '+'}
                    {movement.quantity} {movement.unit}
                  </span>
                </td>
                <td className={styles.tableCell}>
                  {movement.userName || <span className={styles.noUser}>-</span>}
                </td>
                <td className={styles.tableCell}>
                  {movement.reference || <span className={styles.noRef}>-</span>}
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.actions}>
                    {onView && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onView(movement)}
                        title="Ver detalles"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MovementHistory;

