"use client";

import React, { useState } from 'react';
import { Tag, X } from 'lucide-react';
import styles from './OrderDiscounts.module.css';

interface OrderDiscountsProps {
  discountType?: 'coupon' | 'manual';
  couponCode?: string;
  manualDiscount?: number;
  onApplyCoupon?: (code: string) => void;
  onApplyManualDiscount?: (amount: number) => void;
  onRemoveDiscount?: () => void;
}

const OrderDiscounts: React.FC<OrderDiscountsProps> = ({
  discountType,
  couponCode,
  manualDiscount,
  onApplyCoupon,
  onApplyManualDiscount,
  onRemoveDiscount,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [manualInput, setManualInput] = useState(manualDiscount?.toString() || '');

  const handleApplyCoupon = () => {
    if (couponInput.trim()) {
      onApplyCoupon?.(couponInput.trim());
      setCouponInput('');
    }
  };

  const handleApplyManual = () => {
    const amount = parseFloat(manualInput);
    if (!isNaN(amount) && amount > 0) {
      onApplyManualDiscount?.(amount);
    }
  };

  return (
    <div className={styles.discountsContainer}>
      <h3 className={styles.sectionTitle}>
        <Tag size={18} />
        Descuentos
      </h3>
      
      <div className={styles.discountsContent}>
        {discountType ? (
          <div className={styles.activeDiscount}>
            <div className={styles.discountInfo}>
              {discountType === 'coupon' && (
                <>
                  <span className={styles.discountLabel}>Cupón aplicado:</span>
                  <span className={styles.discountValue}>{couponCode}</span>
                </>
              )}
              {discountType === 'manual' && (
                <>
                  <span className={styles.discountLabel}>Descuento manual:</span>
                  <span className={styles.discountValue}>
                    {new Intl.NumberFormat('es-ES', {
                      style: 'currency',
                      currency: 'EUR',
                    }).format(manualDiscount || 0)}
                  </span>
                </>
              )}
            </div>
            {onRemoveDiscount && (
              <button
                className={styles.removeButton}
                onClick={onRemoveDiscount}
              >
                <X size={16} />
                Remover
              </button>
            )}
          </div>
        ) : (
          <div className={styles.discountOptions}>
            <div className={styles.couponSection}>
              <label className={styles.optionLabel}>Aplicar Cupón</label>
              <div className={styles.couponInputGroup}>
                <input
                  type="text"
                  className={styles.couponInput}
                  placeholder="Código de cupón"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleApplyCoupon()}
                />
                <button
                  className={styles.applyButton}
                  onClick={handleApplyCoupon}
                >
                  Aplicar
                </button>
              </div>
            </div>
            
            <div className={styles.manualSection}>
              <label className={styles.optionLabel}>Descuento Manual</label>
              <div className={styles.manualInputGroup}>
                <span className={styles.currencySymbol}>€</span>
                <input
                  type="number"
                  className={styles.manualInput}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  value={manualInput}
                  onChange={(e) => setManualInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleApplyManual()}
                />
                <button
                  className={styles.applyButton}
                  onClick={handleApplyManual}
                >
                  Aplicar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderDiscounts;

