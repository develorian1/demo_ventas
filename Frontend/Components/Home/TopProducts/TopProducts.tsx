"use client";

import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import styles from './TopProducts.module.css';

interface Product {
  name: string;
  sales: number;
  revenue: number;
  change: number;
}

interface TopProductsProps {
  products: Product[];
}

const TopProducts: React.FC<TopProductsProps> = ({ products }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Top 5 Productos Más Vendidos</h2>
      </div>
      <div className={styles.topProductsList}>
        {products.map((product, index) => (
          <div key={index} className={styles.topProductItem}>
            <div className={styles.topProductRank}>{index + 1}</div>
            <div className={styles.topProductInfo}>
              <p className={styles.topProductName}>{product.name}</p>
              <div className={styles.topProductStats}>
                <span className={styles.topProductStat}>{product.sales} ventas</span>
                <span className={styles.topProductStat}>${product.revenue.toLocaleString('es-ES')}</span>
              </div>
            </div>
            <div className={styles.topProductChange}>
              {product.change > 0 ? (
                <span className={styles.positiveChange}>
                  <ArrowUpRight size={14} /> {product.change}%
                </span>
              ) : (
                <span className={styles.negativeChange}>
                  <ArrowDownRight size={14} /> {Math.abs(product.change)}%
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;

