"use client";

import React from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';
import { Product } from './ProductsTable';
import styles from './ProductsCards.module.css';

interface ProductsCardsProps {
  products: Product[];
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  onView?: (product: Product) => void;
  loading?: boolean;
}

const ProductsCards: React.FC<ProductsCardsProps> = ({
  products,
  onEdit,
  onDelete,
  onView,
  loading = false,
}) => {
  const getStatusBadge = (status: Product['status']) => {
    const statusConfig = {
      active: { label: 'Activo', className: styles.statusActive },
      inactive: { label: 'Inactivo', className: styles.statusInactive },
      discontinued: { label: 'Descontinuado', className: styles.statusDiscontinued },
    };

    const config = statusConfig[status] || statusConfig.active;
    return (
      <span className={`${styles.statusBadge} ${config.className}`}>
        {config.label}
      </span>
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  if (loading) {
    return (
      <div className={styles.cardsContainer}>
        <div className={styles.loadingState}>
          <p>Cargando productos...</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className={styles.cardsContainer}>
        <div className={styles.emptyState}>
          <p>No se encontraron productos</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cardsContainer}>
      <div className={styles.cardsGrid}>
        {products.map((product) => (
          <div key={product.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.productName}>{product.name}</h3>
              {getStatusBadge(product.status)}
            </div>
            <div className={styles.cardBody}>
              <div className={styles.cardInfo}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>SKU:</span>
                  <span className={styles.sku}>{product.sku}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Categoría:</span>
                  <span className={styles.infoValue}>{product.category}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Precio:</span>
                  <span className={styles.price}>{formatPrice(product.price)}</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Stock:</span>
                  <span className={product.stock < 10 ? styles.lowStock : styles.stock}>
                    {product.stock}
                  </span>
                </div>
              </div>
            </div>
            <div className={styles.cardFooter}>
              {onView && (
                <button
                  className={styles.cardAction}
                  onClick={() => onView(product)}
                  title="Ver detalles"
                >
                  <Eye size={16} />
                  <span>Ver</span>
                </button>
              )}
              {onEdit && (
                <button
                  className={styles.cardAction}
                  onClick={() => onEdit(product)}
                  title="Editar"
                >
                  <Edit size={16} />
                  <span>Editar</span>
                </button>
              )}
              {onDelete && (
                <button
                  className={`${styles.cardAction} ${styles.deleteAction}`}
                  onClick={() => onDelete(product)}
                  title="Eliminar"
                >
                  <Trash2 size={16} />
                  <span>Eliminar</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsCards;




