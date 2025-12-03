"use client";

import React, { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import styles from './Status.module.css';

export type ServiceStatus = 'active' | 'inactive';

export interface StatusData {
  status: ServiceStatus;
}

interface StatusProps {
  data?: StatusData;
  onChange?: (data: StatusData) => void;
}

const statusOptions: { value: ServiceStatus; label: string; icon: React.ReactNode; description: string }[] = [
  {
    value: 'active',
    label: 'Activo',
    icon: <CheckCircle size={20} />,
    description: 'El servicio está disponible para ofrecer'
  },
  {
    value: 'inactive',
    label: 'Inactivo',
    icon: <XCircle size={20} />,
    description: 'El servicio no está disponible temporalmente'
  },
];

const Status: React.FC<StatusProps> = ({ 
  data = { status: 'active' },
  onChange 
}) => {
  const [formData, setFormData] = useState<StatusData>(data);

  const handleStatusChange = (status: ServiceStatus) => {
    const newData = { status };
    setFormData(newData);
    onChange?.(newData);
  };

  return (
    <div className={styles.statusContainer}>
      <h3 className={styles.widgetTitle}>3.B.4. Estado</h3>
      
      <div className={styles.statusOptions}>
        {statusOptions.map((option) => {
          const isSelected = formData.status === option.value;
          return (
            <div
              key={option.value}
              className={`${styles.statusOption} ${isSelected ? styles.selected : ''}`}
              onClick={() => handleStatusChange(option.value)}
            >
              <div className={styles.statusIcon}>
                {option.icon}
              </div>
              <div className={styles.statusContent}>
                <span className={styles.statusLabel}>{option.label}</span>
                <small className={styles.statusDescription}>{option.description}</small>
              </div>
              {isSelected && (
                <div className={styles.checkmark}>
                  <CheckCircle size={20} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.currentStatus}>
        <span className={styles.currentStatusLabel}>Estado actual:</span>
        <span className={`${styles.statusBadge} ${styles[formData.status]}`}>
          {statusOptions.find(opt => opt.value === formData.status)?.label}
        </span>
      </div>
    </div>
  );
};

export default Status;

