"use client";

import React from 'react';
import { Trash2, Minus, Plus } from 'lucide-react';
import styles from './OrderCart.module.css';

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

interface OrderCartProps {
  items: CartItem[];
  onUpdateQuantity?: (itemId: string, quantity: number) => void;
  onRemoveItem?: (itemId: string) => void;
  onUpdateDiscount?: (itemId: string, discount: number) => void;
}

const OrderCart: React.FC<OrderCartProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onUpdateDiscount,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + item.total, 0);
  };

  if (items.length === 0) {
    return (
      <div className={styles.cartContainer}>
        <h3 className={styles.sectionTitle}>Carrito</h3>
        <div className={styles.emptyCart}>
          <p>El carrito está vacío</p>
          <p className={styles.emptyCartHint}>Busca y agrega productos para comenzar</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartContainer}>
      <h3 className={styles.sectionTitle}>Carrito ({items.length} {items.length === 1 ? 'item' : 'items'})</h3>
      
      <div className={styles.cartItems}>
        {items.map((item) => (
          <div key={item.id} className={styles.cartItem}>
            <div className={styles.itemInfo}>
              <div className={styles.itemName}>{item.productName}</div>
              <div className={styles.itemSku}>SKU: {item.sku}</div>
              <div className={styles.itemPrice}>
                {formatPrice(item.unitPrice)} c/u
              </div>
            </div>
            
            <div className={styles.itemControls}>
              <div className={styles.quantityControl}>
                <button
                  className={styles.quantityButton}
                  onClick={() => onUpdateQuantity?.(item.id, Math.max(1, item.quantity - 1))}
                >
                  <Minus size={14} />
                </button>
                <span className={styles.quantityValue}>{item.quantity}</span>
                <button
                  className={styles.quantityButton}
                  onClick={() => onUpdateQuantity?.(item.id, item.quantity + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>
              
              <div className={styles.discountControl}>
                <label className={styles.discountLabel}>Descuento %:</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={item.discount}
                  onChange={(e) => onUpdateDiscount?.(item.id, Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                  className={styles.discountInput}
                />
              </div>
              
              <div className={styles.itemTotal}>
                {formatPrice(item.total)}
              </div>
              
              <button
                className={styles.removeButton}
                onClick={() => onRemoveItem?.(item.id)}
                title="Eliminar"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className={styles.cartSummary}>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Subtotal:</span>
          <span className={styles.summaryValue}>{formatPrice(calculateSubtotal())}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderCart;

