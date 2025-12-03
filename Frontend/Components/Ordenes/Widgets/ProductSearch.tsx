"use client";

import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import styles from './ProductSearch.module.css';

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
}

interface ProductSearchProps {
  products?: Product[];
  onAddProduct?: (product: Product, quantity: number) => void;
  onSearch?: (query: string) => void;
}

const ProductSearch: React.FC<ProductSearchProps> = ({
  products = [],
  onAddProduct,
  onSearch,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch?.(query);
    setShowResults(query.length > 0);
  };

  const handleQuantityChange = (productId: string, quantity: number) => {
    setQuantities({ ...quantities, [productId]: quantity });
  };

  const handleAddProduct = (product: Product) => {
    const quantity = quantities[product.id] || 1;
    onAddProduct?.(product, quantity);
    setQuantities({ ...quantities, [product.id]: 1 });
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  return (
    <div className={styles.productSearchContainer}>
      <h3 className={styles.sectionTitle}>
        <Search size={18} />
        Buscador de Productos
      </h3>
      
      <div className={styles.searchContent}>
        <div className={styles.searchInputWrapper}>
          <Search className={styles.searchIcon} size={18} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Buscar productos por nombre o SKU..."
            value={searchQuery}
            onChange={handleSearch}
            onFocus={() => setShowResults(searchQuery.length > 0)}
          />
        </div>
        
        {showResults && (
          <div className={styles.resultsDropdown}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div key={product.id} className={styles.productOption}>
                  <div className={styles.productInfo}>
                    <span className={styles.productName}>{product.name}</span>
                    <span className={styles.productSku}>SKU: {product.sku}</span>
                    <span className={styles.productPrice}>{formatPrice(product.price)}</span>
                    <span className={styles.productStock}>
                      Stock: {product.stock}
                    </span>
                  </div>
                  <div className={styles.productActions}>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantities[product.id] || 1}
                      onChange={(e) => handleQuantityChange(product.id, parseInt(e.target.value) || 1)}
                      className={styles.quantityInput}
                    />
                    <button
                      className={styles.addButton}
                      onClick={() => handleAddProduct(product)}
                      disabled={product.stock === 0}
                    >
                      <Plus size={16} />
                      Agregar
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className={styles.noResults}>
                <p>No se encontraron productos</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductSearch;

