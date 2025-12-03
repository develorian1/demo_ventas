"use client";

import React from 'react';
import { CreditCard, Wallet, Banknote } from 'lucide-react';
import styles from './PaymentMethodSelector.module.css';

interface PaymentMethodSelectorProps {
  selectedMethod?: string;
  onSelectMethod?: (method: string) => void;
}

const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  selectedMethod,
  onSelectMethod,
}) => {
  const paymentMethods = [
    { id: 'credit_card', label: 'Tarjeta de Crédito', icon: <CreditCard size={20} /> },
    { id: 'debit_card', label: 'Tarjeta de Débito', icon: <CreditCard size={20} /> },
    { id: 'cash', label: 'Efectivo', icon: <Banknote size={20} /> },
    { id: 'bank_transfer', label: 'Transferencia Bancaria', icon: <Wallet size={20} /> },
    { id: 'paypal', label: 'PayPal', icon: <Wallet size={20} /> },
  ];

  return (
    <div className={styles.paymentMethodContainer}>
      <h3 className={styles.sectionTitle}>
        <CreditCard size={18} />
        Método de Pago
      </h3>
      
      <div className={styles.methodsGrid}>
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            className={`${styles.methodButton} ${selectedMethod === method.id ? styles.methodButtonSelected : ''}`}
            onClick={() => onSelectMethod?.(method.id)}
          >
            <div className={styles.methodIcon}>{method.icon}</div>
            <span className={styles.methodLabel}>{method.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodSelector;

