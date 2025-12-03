"use client";

import React from 'react';
import styles from './ProductLines.module.css';

export interface ProductLine {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

interface ProductLinesProps {
  lines: ProductLine[];
}

const ProductLines: React.FC<ProductLinesProps> = ({ lines }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  return (
    <div className={styles.productLinesContainer}>
      <h3 className={styles.sectionTitle}>Líneas de Producto</h3>
      
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.tableHeader}>Producto</th>
              <th className={styles.tableHeader}>SKU</th>
              <th className={styles.tableHeader}>Cantidad</th>
              <th className={styles.tableHeader}>Precio Unit.</th>
              <th className={styles.tableHeader}>Descuento</th>
              <th className={styles.tableHeader}>Total</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <tr key={line.id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  <div className={styles.productName}>{line.productName}</div>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.sku}>{line.sku}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.quantity}>{line.quantity}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.price}>{formatPrice(line.unitPrice)}</span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.discount}>
                    {line.discount > 0 ? `-${line.discount}%` : '-'}
                  </span>
                </td>
                <td className={styles.tableCell}>
                  <span className={styles.total}>{formatPrice(line.total)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductLines;

