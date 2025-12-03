"use client";

import React, { useState, useMemo } from 'react';
import { ArrowRight, Search, CheckSquare, Square } from 'lucide-react';
import styles from './BulkAssignment.module.css';

export interface Product {
  id: string;
  name: string;
  sku: string;
  currentCategory: string;
}

interface BulkAssignmentProps {
  products?: Product[];
  categories?: Array<{ id: string; name: string }>;
  onAssign?: (productIds: string[], categoryId: string) => void;
}

const BulkAssignment: React.FC<BulkAssignmentProps> = ({
  products = [],
  categories = [],
  onAssign,
}) => {
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [targetCategory, setTargetCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        product =>
          product.name.toLowerCase().includes(query) ||
          product.sku.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (filterCategory !== 'all') {
      result = result.filter(product => product.currentCategory === filterCategory);
    }

    return result;
  }, [products, searchQuery, filterCategory]);

  const handleToggleProduct = (productId: string) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }
    setSelectedProducts(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedProducts.size === filteredProducts.length) {
      setSelectedProducts(new Set());
    } else {
      setSelectedProducts(new Set(filteredProducts.map(p => p.id)));
    }
  };

  const handleAssign = () => {
    if (selectedProducts.size === 0) {
      alert('Seleccione al menos un producto');
      return;
    }
    if (!targetCategory) {
      alert('Seleccione una categoría de destino');
      return;
    }

    const confirmMessage = `¿Está seguro de mover ${selectedProducts.size} producto(s) a la categoría seleccionada?`;
    if (confirm(confirmMessage)) {
      onAssign?.(Array.from(selectedProducts), targetCategory);
      setSelectedProducts(new Set());
      setTargetCategory('');
    }
  };

  const selectedCount = selectedProducts.size;
  const allSelected = filteredProducts.length > 0 && selectedProducts.size === filteredProducts.length;

  return (
    <div className={styles.bulkAssignmentContainer}>
      <h3 className={styles.widgetTitle}>2.D.3. Asignación masiva</h3>

      <div className={styles.assignmentSection}>
        <div className={styles.productsSection}>
          <div className={styles.sectionHeader}>
            <h4 className={styles.sectionTitle}>Productos</h4>
            <div className={styles.controls}>
              <div className={styles.searchWrapper}>
                <Search className={styles.searchIcon} size={16} />
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Buscar productos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <select
                className={styles.filterSelect}
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">Todas las categorías</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.selectAllSection}>
            <button
              className={styles.selectAllButton}
              onClick={handleSelectAll}
            >
              {allSelected ? <CheckSquare size={16} /> : <Square size={16} />}
              {allSelected ? 'Deseleccionar todos' : 'Seleccionar todos'}
            </button>
            <span className={styles.selectedCount}>
              {selectedCount} seleccionado(s)
            </span>
          </div>

          <div className={styles.productsList}>
            {filteredProducts.length === 0 ? (
              <div className={styles.emptyState}>
                <p>No hay productos disponibles</p>
                <small>No se encontraron productos con los filtros aplicados</small>
              </div>
            ) : (
              filteredProducts.map((product) => {
                const isSelected = selectedProducts.has(product.id);
                const currentCategoryName = categories.find(
                  cat => cat.id === product.currentCategory
                )?.name || product.currentCategory;

                return (
                  <div
                    key={product.id}
                    className={`${styles.productItem} ${isSelected ? styles.selected : ''}`}
                    onClick={() => handleToggleProduct(product.id)}
                  >
                    <div className={styles.productCheckbox}>
                      {isSelected ? <CheckSquare size={18} /> : <Square size={18} />}
                    </div>
                    <div className={styles.productInfo}>
                      <span className={styles.productName}>{product.name}</span>
                      <span className={styles.productSku}>{product.sku}</span>
                      <span className={styles.productCategory}>
                        Categoría actual: {currentCategoryName}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className={styles.arrowSection}>
          <ArrowRight className={styles.arrowIcon} size={24} />
        </div>

        <div className={styles.categorySection}>
          <h4 className={styles.sectionTitle}>Categoría de destino</h4>
          <select
            className={styles.categorySelect}
            value={targetCategory}
            onChange={(e) => setTargetCategory(e.target.value)}
          >
            <option value="">Seleccione una categoría</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {targetCategory && (
            <div className={styles.targetInfo}>
              <p>
                Se moverán <strong>{selectedCount}</strong> producto(s) a{' '}
                <strong>{categories.find(c => c.id === targetCategory)?.name}</strong>
              </p>
            </div>
          )}
          <button
            className={styles.assignButton}
            onClick={handleAssign}
            disabled={selectedCount === 0 || !targetCategory}
          >
            Mover productos
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkAssignment;

