"use client";

import React from 'react';
import { Heart, Trash2 } from 'lucide-react';
import styles from './Wishlist.module.css';

export interface WishlistItem {
  id: string;
  productName: string;
  productId: string;
  price: number;
  imageUrl?: string;
}

export interface WishlistData {
  items: WishlistItem[];
}

interface WishlistProps {
  data: WishlistData;
  onRemoveItem?: (itemId: string) => void;
  onViewProduct?: (productId: string) => void;
  readOnly?: boolean;
}

const Wishlist: React.FC<WishlistProps> = ({ 
  data, 
  onRemoveItem,
  onViewProduct,
  readOnly = false 
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <div className={styles.iconContainer}>
          <Heart size={24} className={styles.icon} />
        </div>
        <h3 className={styles.widgetTitle}>Lista de Deseos</h3>
        <span className={styles.itemCount}>{data.items.length} productos</span>
      </div>

      {data.items.length === 0 ? (
        <div className={styles.emptyState}>
          <Heart size={48} className={styles.emptyIcon} />
          <p>No hay productos en la lista de deseos</p>
        </div>
      ) : (
        <div className={styles.itemsList}>
          {data.items.map((item) => (
            <div key={item.id} className={styles.itemCard}>
              {item.imageUrl && (
                <div className={styles.itemImage}>
                  <img src={item.imageUrl} alt={item.productName} />
                </div>
              )}
              <div className={styles.itemInfo}>
                <h4 
                  className={styles.itemName}
                  onClick={() => onViewProduct?.(item.productId)}
                  style={{ cursor: onViewProduct ? 'pointer' : 'default' }}
                >
                  {item.productName}
                </h4>
                <span className={styles.itemPrice}>{formatPrice(item.price)}</span>
              </div>
              {!readOnly && onRemoveItem && (
                <button
                  className={styles.removeButton}
                  onClick={() => onRemoveItem(item.id)}
                  title="Eliminar de lista de deseos"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;

