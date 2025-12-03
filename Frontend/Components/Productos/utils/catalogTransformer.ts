import { Product } from '../Widgets/ProductsTable';
import { CategoryNode } from '../Widgets/CategoryTree';
import mockCatalog from '../../mock_catalog.json';

// Types for the raw JSON data
interface RawCategory {
  category_id: number;
  name: string;
  parent_id: number | null;
  description: string;
  image_url: string;
}

interface RawProduct {
  sku: string;
  name: string;
  description: string;
  image_url: string;
  category_id: number;
  price: number;
  stock: number;
  status: 'active' | 'inactive' | 'discontinued';
  created_at: string;
}

interface RawCatalog {
  categories: RawCategory[];
  products: RawProduct[];
}

/**
 * Transform raw product data to Product interface
 */
export function transformProduct(rawProduct: RawProduct, categoryName: string): Product {
  return {
    id: rawProduct.sku, // Use SKU as ID
    name: rawProduct.name,
    sku: rawProduct.sku,
    category: categoryName,
    price: rawProduct.price,
    stock: rawProduct.stock,
    status: rawProduct.status,
    description: rawProduct.description,
    image_url: rawProduct.image_url,
    created_at: rawProduct.created_at,
  };
}

/**
 * Transform raw category data to CategoryNode interface
 */
export function transformCategory(
  rawCategory: RawCategory,
  productCount: number
): CategoryNode {
  return {
    id: rawCategory.category_id.toString(),
    name: rawCategory.name,
    parentId: rawCategory.parent_id ? rawCategory.parent_id.toString() : null,
    productCount,
  };
}

/**
 * Get all transformed products from mock catalog
 */
export function getTransformedProducts(): Product[] {
  const catalog = mockCatalog as RawCatalog;
  const categoryMap = new Map<number, string>();
  
  // Create category ID to name mapping
  catalog.categories.forEach(cat => {
    categoryMap.set(cat.category_id, cat.name);
  });

  // Transform products
  return catalog.products.map(product => {
    const categoryName = categoryMap.get(product.category_id) || 'Sin categoría';
    return transformProduct(product, categoryName);
  });
}

/**
 * Get all transformed categories from mock catalog
 */
export function getTransformedCategories(): CategoryNode[] {
  const catalog = mockCatalog as RawCatalog;
  
  // Count products per category
  const productCounts = new Map<number, number>();
  catalog.products.forEach(product => {
    const count = productCounts.get(product.category_id) || 0;
    productCounts.set(product.category_id, count + 1);
  });

  // Transform categories
  return catalog.categories.map(category => {
    const productCount = productCounts.get(category.category_id) || 0;
    return transformCategory(category, productCount);
  });
}

/**
 * Get category names as array for filters
 */
export function getCategoryNames(): string[] {
  const catalog = mockCatalog as RawCatalog;
  return catalog.categories.map(cat => cat.name);
}

