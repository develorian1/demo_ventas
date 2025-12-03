"use client";

import React from 'react';
import { Edit, Eye } from 'lucide-react';
import styles from './ProductsTable.module.css';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: 'active' | 'inactive' | 'discontinued';
  description?: string;
  image_url?: string;
  created_at?: string;
}

interface ProductsTableProps {
  products: Product[];
  onEdit?: (product: Product) => void;
  onView?: (product: Product) => void;
  loading?: boolean;
}

const ProductsTable: React.FC<ProductsTableProps> = ({
  products,
  onEdit,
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
      <div className={styles.tableContainer}>
        <div className={styles.loadingState}>
          <p>Cargando productos...</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className={styles.tableContainer}>
        <div className={styles.emptyState}>
          <p>No se encontraron productos</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.tableHeader}>Nombre</th>
              <th className={styles.tableHeader}>SKU</th>
              <th className={styles.tableHeader}>Categoría</th>
              <th className={styles.tableHeader}>Precio</th>
              <th className={styles.tableHeader}>Stock</th>
              <th className={styles.tableHeader}>Estado</th>
              <th className={styles.tableHeader}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <div className={styles.productName}>{product.name}</div>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.sku}>{product.sku}</span>
                </td>
                <td className={styles.tableCell}>{product.category}</td>
                <td className={styles.tableCell}>
                  <span className={styles.price}>{formatPrice(product.price)}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={product.stock < 10 ? styles.lowStock : styles.stock}>
                    {product.stock}
                  </span>
                </td>
                <td className={styles.tableCell}>
                  {getStatusBadge(product.status)}
                </td>
                <td className={styles.tableCell}>
                  <div className={styles.actions}>
                    {onView && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onView(product)}
                        title="Ver detalles"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        className={styles.actionButton}
                        onClick={() => onEdit(product)}
                        title="Editar (incluye Variantes y Eliminar)"
                      >
                        <Edit size={16} />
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

export default ProductsTable;




