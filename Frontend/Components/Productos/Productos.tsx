"use client";

import React, { useState, useMemo } from 'react';
import { X } from 'lucide-react';
import TabControl, { Tab } from '../Layout/tabControl';
import SearchBar, { FilterValues } from './Widgets/SearchBar';
import ProductsTable, { Product } from './Widgets/ProductsTable';
import ProductsCards from './Widgets/ProductsCards';
import ViewSelector, { ViewMode } from './Widgets/ViewSelector';
import ExportButton, { ExportFormat } from './Widgets/ExportButton';
import Pagination from './Widgets/Pagination';
import BasicInfo, { BasicInfoData } from './Widgets/BasicInfo';
import Descriptions, { DescriptionsData } from './Widgets/Descriptions';
import Classification, { ClassificationData } from './Widgets/Classification';
import ImageGallery, { ImageItem } from './Widgets/ImageGallery';
import Prices, { PricesData } from './Widgets/Prices';
import Taxes, { TaxesData } from './Widgets/Taxes';
import Inventory, { InventoryData } from './Widgets/Inventory';
import Status, { StatusData } from './Widgets/Status';
import Attributes, { AttributesData, Attribute } from './Widgets/Attributes';
import VariantsTable, { VariantsTableData } from './Widgets/VariantsTable';
import CombinationGenerator from './Widgets/CombinationGenerator';
import CategoryTree, { CategoryNode } from './Widgets/CategoryTree';
import CategoryForm, { CategoryFormData } from './Widgets/CategoryForm';
import BulkAssignment from './Widgets/BulkAssignment';
import styles from './Productos.module.css';
import {
  getTransformedProducts,
  getTransformedCategories,
  getCategoryNames,
} from './utils/catalogTransformer';

// Load data from mock_catalog.json
const sampleProducts: Product[] = getTransformedProducts();
const sampleCategories = getCategoryNames();

// Sub-components for each tab
const ListadoProductos = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterValues>({ status: 'all' });
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editModalTab, setEditModalTab] = useState<'edit' | 'delete' | 'variantes'>('edit');

  // Filter and search products
  const filteredProducts = useMemo(() => {
    let result = [...sampleProducts];

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.sku.toLowerCase().includes(query) ||
          (product.description && product.description.toLowerCase().includes(query))
      );
    }

    // Apply filters
    if (filters.category) {
      result = result.filter((product) => product.category === filters.category);
    }

    if (filters.minPrice !== undefined) {
      result = result.filter((product) => product.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      result = result.filter((product) => product.price <= filters.maxPrice!);
    }

    if (filters.minStock !== undefined) {
      result = result.filter((product) => product.stock >= filters.minStock!);
    }

    if (filters.maxStock !== undefined) {
      result = result.filter((product) => product.stock <= filters.maxStock!);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter((product) => product.status === filters.status);
    }

    return result;
  }, [searchQuery, filters]);

  // Paginate products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: FilterValues) => {
    setFilters(newFilters);
  };

  const handleExport = (format: ExportFormat) => {
    // TODO: Implement export functionality
    console.log(`Exporting to ${format}`, filteredProducts);
    alert(`Funcionalidad de exportación a ${format.toUpperCase()} será implementada próximamente`);
  };

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setEditModalTab('edit');
    setShowEditModal(true);
  };

  const handleDelete = (product: Product) => {
    setSelectedProduct(product);
    setEditModalTab('delete');
    setShowEditModal(true);
  };

  const handleView = (product: Product) => {
    setSelectedProduct(product);
    setShowViewModal(true);
  };

  const handleOpenVariantes = (product: Product) => {
    setSelectedProduct(product);
    setEditModalTab('variantes');
    setShowEditModal(true);
  };

  const handleConfirmDelete = () => {
    if (selectedProduct && confirm(`¿Está seguro de eliminar el producto "${selectedProduct.name}"?`)) {
      // TODO: Implement delete functionality
      console.log('Delete product:', selectedProduct);
      setShowEditModal(false);
      setSelectedProduct(null);
    }
  };

  return (
    <div className={styles.tabContent}>
      {/* TOP BLOCK - Search & Filters */}
      <div className={styles.topBlock}>
        <SearchBar 
          onSearch={handleSearch} 
          onFilterChange={handleFilterChange}
          categories={sampleCategories}
        />
        <div className={styles.toolbar}>
          <ViewSelector 
            currentView={viewMode} 
            onViewChange={setViewMode} 
          />
          <ExportButton onExport={handleExport} />
        </div>
      </div>

      {/* MID BLOCK - Table / Cards */}
      <div className={styles.midBlock}>
        {viewMode === 'table' ? (
          <ProductsTable
            products={paginatedProducts}
            onEdit={handleEdit}
            onView={handleView}
          />
        ) : (
          <ProductsCards
            products={paginatedProducts}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
          />
        )}
      </div>

      {/* BOT BLOCK - Pagination */}
      <div className={styles.botBlock}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredProducts.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
        />
      </div>

      {/* View Product Modal - Simple Details Card */}
      {showViewModal && selectedProduct && (
        <div className={styles.modalOverlay} onClick={() => setShowViewModal(false)}>
          <div className={styles.viewModalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Detalles del Producto</h2>
              <button
                className={styles.modalCloseButton}
                onClick={() => setShowViewModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className={styles.viewModalBody}>
              <ViewProductCard product={selectedProduct} />
            </div>
          </div>
        </div>
      )}

      {/* Edit Product Modal - With Tabs for Edit, Delete, Variantes */}
      {showEditModal && selectedProduct && (
        <div className={styles.modalOverlay} onClick={() => setShowEditModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Gestionar Producto</h2>
              <button
                className={styles.modalCloseButton}
                onClick={() => setShowEditModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className={styles.editModalTabs}>
              <button
                className={`${styles.editTabButton} ${editModalTab === 'edit' ? styles.editTabButtonActive : ''}`}
                onClick={() => setEditModalTab('edit')}
              >
                Editar
              </button>
              <button
                className={`${styles.editTabButton} ${editModalTab === 'variantes' ? styles.editTabButtonActive : ''}`}
                onClick={() => setEditModalTab('variantes')}
              >
                Variantes
              </button>
              <button
                className={`${styles.editTabButton} ${editModalTab === 'delete' ? styles.editTabButtonActive : ''}`}
                onClick={() => setEditModalTab('delete')}
              >
                Eliminar
              </button>
            </div>
            <div className={styles.modalBody}>
              {editModalTab === 'edit' && (
                <FichaProductoContent product={selectedProduct} />
              )}
              {editModalTab === 'variantes' && (
                <VariantesContent product={selectedProduct} />
              )}
              {editModalTab === 'delete' && (
                <DeleteProductContent 
                  product={selectedProduct} 
                  onConfirm={handleConfirmDelete}
                  onCancel={() => setShowEditModal(false)}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ViewProductCard - Simple read-only product details card
const ViewProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  const getStatusLabel = (status: Product['status']) => {
    const statusMap = {
      active: 'Activo',
      inactive: 'Inactivo',
      discontinued: 'Descontinuado',
    };
    return statusMap[status] || status;
  };

  const getStatusClass = (status: Product['status']) => {
    const statusClasses = {
      active: styles.viewStatusActive,
      inactive: styles.viewStatusInactive,
      discontinued: styles.viewStatusDiscontinued,
    };
    return statusClasses[status] || '';
  };

  return (
    <div className={styles.viewProductCard}>
      {product.image_url && (
        <div className={styles.viewProductImage}>
          <img src={product.image_url} alt={product.name} />
        </div>
      )}
      <div className={styles.viewProductInfo}>
        <div className={styles.viewProductHeader}>
          <h3 className={styles.viewProductName}>{product.name}</h3>
          <span className={`${styles.viewStatusBadge} ${getStatusClass(product.status)}`}>
            {getStatusLabel(product.status)}
          </span>
        </div>
        
        <div className={styles.viewProductDetails}>
          <div className={styles.viewDetailRow}>
            <span className={styles.viewDetailLabel}>SKU:</span>
            <span className={styles.viewDetailValue}>{product.sku}</span>
          </div>
          
          <div className={styles.viewDetailRow}>
            <span className={styles.viewDetailLabel}>Categoría:</span>
            <span className={styles.viewDetailValue}>{product.category}</span>
          </div>
          
          <div className={styles.viewDetailRow}>
            <span className={styles.viewDetailLabel}>Precio:</span>
            <span className={styles.viewDetailValue}>{formatPrice(product.price)}</span>
          </div>
          
          <div className={styles.viewDetailRow}>
            <span className={styles.viewDetailLabel}>Stock:</span>
            <span className={`${styles.viewDetailValue} ${product.stock < 10 ? styles.viewLowStock : ''}`}>
              {product.stock} unidades
            </span>
          </div>
          
          {product.description && (
            <div className={styles.viewDetailRow}>
              <span className={styles.viewDetailLabel}>Descripción:</span>
              <span className={styles.viewDetailValue}>{product.description}</span>
            </div>
          )}
          
          {product.created_at && (
            <div className={styles.viewDetailRow}>
              <span className={styles.viewDetailLabel}>Fecha de creación:</span>
              <span className={styles.viewDetailValue}>
                {new Date(product.created_at).toLocaleDateString('es-ES')}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// DeleteProductContent - Delete confirmation in edit modal
const DeleteProductContent: React.FC<{ 
  product: Product; 
  onConfirm: () => void;
  onCancel: () => void;
}> = ({ product, onConfirm, onCancel }) => {
  return (
    <div className={styles.deleteProductContent}>
      <div className={styles.deleteWarning}>
        <h3 className={styles.deleteTitle}>¿Eliminar producto?</h3>
        <p className={styles.deleteMessage}>
          Está a punto de eliminar el producto <strong>"{product.name}"</strong> (SKU: {product.sku}).
        </p>
        <p className={styles.deleteWarningText}>
          Esta acción no se puede deshacer. Todos los datos relacionados con este producto serán eliminados permanentemente.
        </p>
      </div>
      <div className={styles.deleteActions}>
        <button
          className={styles.deleteCancelButton}
          onClick={onCancel}
        >
          Cancelar
        </button>
        <button
          className={styles.deleteConfirmButton}
          onClick={onConfirm}
        >
          Eliminar Producto
        </button>
      </div>
    </div>
  );
};

// FichaProductoContent - extracted for use in modal
const FichaProductoContent: React.FC<{ product?: Product | null }> = ({ product }) => {
  const [productData, setProductData] = useState<{
    basicInfo: BasicInfoData;
    descriptions: DescriptionsData;
    classification: ClassificationData;
    images: ImageItem[];
    prices: PricesData;
    taxes: TaxesData;
    inventory: InventoryData;
    status: StatusData;
  }>({
    basicInfo: { 
      name: product?.name || '', 
      sku: product?.sku || '', 
      barcode: '' 
    },
    descriptions: { shortDescription: '', longDescription: product?.description || '' },
    classification: { category: product?.category || '', subcategory: '' },
    images: [],
    prices: { basePrice: product?.price || 0, salePrice: product?.price || 0, costPrice: 0, currency: 'USD' },
    taxes: { taxRates: [] },
    inventory: { stock: product?.stock || 0, unitOfMeasure: 'unidad', minStock: 0, maxStock: 0, trackInventory: true },
    status: { status: product?.status || 'active' },
  });

  const handleSave = () => {
    // TODO: Implement save functionality
    console.log('Saving product:', productData);
    alert('Funcionalidad de guardado será implementada próximamente');
  };

  return (
    <div className={styles.modalFormContent}>
      <div className={styles.modalFormHeader}>
        <button className={styles.saveButton} onClick={handleSave}>
          Guardar Producto
        </button>
      </div>
      
      <div className={styles.modalFormGrid}>
        <BasicInfo
          data={productData.basicInfo}
          onChange={(data) => setProductData({ ...productData, basicInfo: data })}
        />
        
        <Descriptions
          data={productData.descriptions}
          onChange={(data) => setProductData({ ...productData, descriptions: data })}
        />
        
        <Classification
          data={productData.classification}
          categories={sampleCategories}
          onChange={(data) => setProductData({ ...productData, classification: data })}
        />
        
        <ImageGallery
          images={productData.images}
          onChange={(images) => setProductData({ ...productData, images })}
        />
        
        <Prices
          data={productData.prices}
          onChange={(data) => setProductData({ ...productData, prices: data })}
        />
        
        <Taxes
          data={productData.taxes}
          onChange={(data) => setProductData({ ...productData, taxes: data })}
        />
        
        <Inventory
          data={productData.inventory}
          onChange={(data) => setProductData({ ...productData, inventory: data })}
        />
        
        <Status
          data={productData.status}
          onChange={(data) => setProductData({ ...productData, status: data })}
        />
      </div>
    </div>
  );
};

// VariantesContent - extracted for use in modal
const VariantesContent: React.FC<{ product?: Product | null }> = ({ product }) => {
  const [attributesData, setAttributesData] = useState<AttributesData>({ attributes: [] });
  const [variantsData, setVariantsData] = useState<VariantsTableData>({ variants: [] });

  const handleAttributesChange = (data: AttributesData) => {
    setAttributesData(data);
  };

  const handleVariantsChange = (data: VariantsTableData) => {
    setVariantsData(data);
  };

  const handleGenerateCombinations = (combinations: Array<{
    attributes: Array<{ attributeId: string; attributeName: string; value: string }>;
    sku: string;
    price: number;
    cost: number;
    stock: number;
  }>) => {
    const newVariants = combinations.map(combo => ({
      id: `variant-${Date.now()}-${Math.random()}`,
      sku: combo.sku,
      attributes: combo.attributes,
      price: combo.price,
      cost: combo.cost,
      stock: combo.stock,
    }));
    setVariantsData({ variants: [...variantsData.variants, ...newVariants] });
  };

  // Convert attributes to format expected by VariantsTable and CombinationGenerator
  const attributesForVariants = attributesData.attributes.map(attr => ({
    id: attr.id,
    name: attr.name,
    type: attr.type,
    values: attr.values,
  }));

  return (
    <div className={styles.modalFormContent}>
      <div className={styles.modalFormGrid}>
        <Attributes
          data={attributesData}
          onChange={handleAttributesChange}
        />
        
        <VariantsTable
          data={variantsData}
          attributes={attributesForVariants}
          onChange={handleVariantsChange}
        />
        
        <CombinationGenerator
          attributes={attributesForVariants}
          onGenerate={handleGenerateCombinations}
        />
      </div>
    </div>
  );
};

const Categorias = () => {
  const [categories, setCategories] = useState<CategoryNode[]>(getTransformedCategories());
  const [selectedCategory, setSelectedCategory] = useState<CategoryNode | null>(null);
  const [editingCategory, setEditingCategory] = useState<CategoryFormData | null>(null);

  const handleCategorySelect = (category: CategoryNode) => {
    setSelectedCategory(category);
    setEditingCategory({
      id: category.id,
      name: category.name,
      parentId: category.parentId,
      description: '',
    });
  };

  const handleCategoryAdd = (parentId: string | null) => {
    setEditingCategory({
      name: '',
      parentId,
      description: '',
    });
    setSelectedCategory(null);
  };

  const handleCategoryEdit = (category: CategoryNode) => {
    setEditingCategory({
      id: category.id,
      name: category.name,
      parentId: category.parentId,
      description: '',
    });
    setSelectedCategory(category);
  };

  const handleCategorySave = (data: CategoryFormData) => {
    if (data.id) {
      // Update existing category
      setCategories(prev => prev.map(cat =>
        cat.id === data.id
          ? { ...cat, name: data.name, parentId: data.parentId }
          : cat
      ));
    } else {
      // Add new category
      const newCategory: CategoryNode = {
        id: `cat-${Date.now()}`,
        name: data.name,
        parentId: data.parentId,
        productCount: 0,
      };
      setCategories(prev => [...prev, newCategory]);
    }
    setEditingCategory(null);
    setSelectedCategory(null);
  };

  const handleCategoryDelete = (category: CategoryNode) => {
    setCategories(prev => prev.filter(cat => cat.id !== category.id));
    if (selectedCategory?.id === category.id) {
      setSelectedCategory(null);
      setEditingCategory(null);
    }
  };

  const handleBulkAssign = (productIds: string[], categoryId: string) => {
    // TODO: Implement bulk assignment logic
    console.log('Moving products:', productIds, 'to category:', categoryId);
    alert(`Se moverán ${productIds.length} producto(s) a la categoría seleccionada`);
  };

  // Flatten categories for parent selection
  const flatCategories = categories.map(cat => ({ id: cat.id, name: cat.name }));

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Categorías</h2>
      <div className={styles.formGrid}>
        <CategoryTree
          categories={categories}
          selectedCategoryId={selectedCategory?.id}
          onSelect={handleCategorySelect}
          onAdd={handleCategoryAdd}
          onEdit={handleCategoryEdit}
          onDelete={handleCategoryDelete}
        />
        
        <CategoryForm
          category={editingCategory}
          parentCategories={flatCategories.filter(cat => cat.id !== editingCategory?.id)}
          onSave={handleCategorySave}
          onCancel={() => {
            setEditingCategory(null);
            setSelectedCategory(null);
          }}
        />
        
        <BulkAssignment
          products={sampleProducts.map(p => ({
            id: p.id,
            name: p.name,
            sku: p.sku,
            currentCategory: p.category,
          }))}
          categories={flatCategories}
          onAssign={handleBulkAssign}
        />
      </div>
    </div>
  );
};

// Export tabs configuration for use with Homepage
export const productosTabs: Tab[] = [
  {
    id: 'listado',
    label: 'Listado de Productos',
    component: <ListadoProductos />,
  },
  {
    id: 'categorias',
    label: 'Categorías',
    component: <Categorias />,
  },
];

// Main Productos Component
const Productos: React.FC<{ activeTabId?: string }> = ({ activeTabId = 'listado' }) => {
  const activeTabComponent = productosTabs.find(tab => tab.id === activeTabId)?.component;

  return (
    <div className={styles.productosContainer}>
      {activeTabComponent}
    </div>
  );
};

export default Productos;
export { Productos };
export type { Tab };

