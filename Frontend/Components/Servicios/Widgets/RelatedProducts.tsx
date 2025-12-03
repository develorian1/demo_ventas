"use client";

import React, { useState } from 'react';
import { X, Plus, Search } from 'lucide-react';
import styles from './RelatedProducts.module.css';

export interface RelatedProduct {
  id: string;
  name: string;
  sku: string;
}

export interface RelatedProductsData {
  products: RelatedProduct[];
}

interface RelatedProductsProps {
  data?: RelatedProductsData;
  availableProducts?: RelatedProduct[];
  onChange?: (data: RelatedProductsData) => void;
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({ 
  data = { products: [] },
  availableProducts = [],
  onChange 
}) => {
  const [formData, setFormData] = useState<RelatedProductsData>(data);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAddProduct = (product: RelatedProduct) => {
    if (!formData.products.find(p => p.id === product.id)) {
      const newData = { products: [...formData.products, product] };
      setFormData(newData);
      onChange?.(newData);
    }
    setShowAddModal(false);
    setSearchQuery('');
  };

  const handleRemoveProduct = (productId: string) => {
    const newData = { products: formData.products.filter(p => p.id !== productId) };
    setFormData(newData);
    onChange?.(newData);
  };

  const filteredAvailableProducts = availableProducts.filter(product => {
    if (!formData.products.find(p => p.id === product.id)) {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          product.name.toLowerCase().includes(query) ||
          product.sku.toLowerCase().includes(query)
        );
      }
      return true;
    }
    return false;
  });

  return (
    <div className={styles.relatedProductsContainer}>
      <h3 className={styles.widgetTitle}>3.B.3. Productos relacionados</h3>
      
      <div className={styles.productsList}>
        {formData.products.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No hay productos relacionados</p>
            <small>Agregue productos que estén relacionados con este servicio</small>
          </div>
        ) : (
          <div className={styles.productsGrid}>
            {formData.products.map((product) => (
              <div key={product.id} className={styles.productChip}>
                <div className={styles.productInfo}>
                  <span className={styles.productName}>{product.name}</span>
                  <span className={styles.productSku}>{product.sku}</span>
                </div>
                <button
                  className={styles.removeButton}
                  onClick={() => handleRemoveProduct(product.id)}
                  title="Eliminar"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        className={styles.addButton}
        onClick={() => setShowAddModal(true)}
      >
        <Plus size={18} />
        Agregar producto
      </button>

      {showAddModal && (
        <div className={styles.modalOverlay} onClick={() => setShowAddModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h4>Agregar producto relacionado</h4>
              <button
                className={styles.closeButton}
                onClick={() => {
                  setShowAddModal(false);
                  setSearchQuery('');
                }}
              >
                <X size={20} />
              </button>
            </div>
            
            <div className={styles.searchWrapper}>
              <Search className={styles.searchIcon} size={18} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Buscar por nombre o SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className={styles.productsListModal}>
              {filteredAvailableProducts.length === 0 ? (
                <div className={styles.emptyState}>
                  <p>No se encontraron productos disponibles</p>
                </div>
              ) : (
                filteredAvailableProducts.map((product) => (
                  <div
                    key={product.id}
                    className={styles.productItem}
                    onClick={() => handleAddProduct(product)}
                  >
                    <div className={styles.productItemInfo}>
                      <span className={styles.productItemName}>{product.name}</span>
                      <span className={styles.productItemSku}>{product.sku}</span>
                    </div>
                    <Plus size={18} className={styles.addIcon} />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RelatedProducts;

