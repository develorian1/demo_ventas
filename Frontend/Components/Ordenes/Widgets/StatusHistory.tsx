"use client";

import React from 'react';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import styles from './StatusHistory.module.css';

interface StatusChange {
  id: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  user?: string;
  note?: string;
}

interface StatusHistoryProps {
  history: StatusChange[];
}

const StatusHistory: React.FC<StatusHistoryProps> = ({ history }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusLabel = (status: StatusChange['status']) => {
    const labels = {
      pending: 'Pendiente',
      processing: 'En Proceso',
      shipped: 'Enviado',
      delivered: 'Entregado',
      cancelled: 'Cancelado',
    };
    return labels[status] || status;
  };

  const getStatusIcon = (status: StatusChange['status']) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle size={18} className={styles.iconDelivered} />;
      case 'cancelled':
        return <XCircle size={18} className={styles.iconCancelled} />;
      default:
        return <Clock size={18} className={styles.iconPending} />;
    }
  };

  return (
    <div className={styles.statusHistoryContainer}>
      <h3 className={styles.sectionTitle}>Historial de Estados</h3>
      
      <div className={styles.timeline}>
        {history.map((change, index) => (
          <div key={change.id} className={styles.timelineItem}>
            <div className={styles.timelineMarker}>
              {getStatusIcon(change.status)}
            </div>
            <div className={styles.timelineContent}>
              <div className={styles.timelineHeader}>
                <span className={styles.statusLabel}>{getStatusLabel(change.status)}</span>
                <span className={styles.timelineDate}>{formatDate(change.date)}</span>
              </div>
              {change.user && (
                <div className={styles.timelineUser}>
                  Por: {change.user}
                </div>
              )}
              {change.note && (
                <div className={styles.timelineNote}>
                  {change.note}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusHistory;

