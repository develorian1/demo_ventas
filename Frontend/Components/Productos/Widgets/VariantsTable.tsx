"use client";

import React, { useState, useMemo } from 'react';
import { Edit2, Trash2, Plus } from 'lucide-react';
import styles from './VariantsTable.module.css';

export interface VariantAttribute {
  attributeId: string;
  attributeName: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  attributes: VariantAttribute[];
  price: number;
  cost: number;
  stock: number;
  image?: string;
}

export interface VariantsTableData {
  variants: ProductVariant[];
}

interface VariantsTableProps {
  data?: VariantsTableData;
  attributes?: Array<{ id: string; name: string; type: string; values: Array<{ id: string; value: string }> }>;
  onChange?: (data: VariantsTableData) => void;
}

const VariantsTable: React.FC<VariantsTableProps> = ({ 
  data = { variants: [] },
  attributes = [],
  onChange 
}) => {
  const [formData, setFormData] = useState<VariantsTableData>(data);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<ProductVariant>>({});

  const handleEdit = (variant: ProductVariant) => {
    setEditingId(variant.id);
    setEditData({ ...variant });
  };

  const handleSave = (id: string) => {
    const newVariants = formData.variants.map(variant => 
      variant.id === id ? { ...variant, ...editData } : variant
    );
    const newData = { variants: newVariants };
    setFormData(newData);
    onChange?.(newData);
    setEditingId(null);
    setEditData({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Está seguro de eliminar esta variante?')) {
      const newVariants = formData.variants.filter(v => v.id !== id);
      const newData = { variants: newVariants };
      setFormData(newData);
      onChange?.(newData);
    }
  };

  const handleAddVariant = () => {
    const newVariant: ProductVariant = {
      id: `variant-${Date.now()}`,
      sku: `SKU-${Date.now()}`,
      attributes: attributes.map(attr => ({
        attributeId: attr.id,
        attributeName: attr.name,
        value: '',
      })),
      price: 0,
      cost: 0,
      stock: 0,
    };
    const newVariants = [...formData.variants, newVariant];
    const newData = { variants: newVariants };
    setFormData(newData);
    onChange?.(newData);
    setEditingId(newVariant.id);
    setEditData(newVariant);
  };

  const getAttributeDisplay = (variant: ProductVariant) => {
    return variant.attributes
      .filter(attr => attr.value)
      .map(attr => `${attr.attributeName}: ${attr.value}`)
      .join(', ') || 'Sin atributos';
  };

  return (
    <div className={styles.variantsTableContainer}>
      <div className={styles.tableHeader}>
        <h3 className={styles.widgetTitle}>2.C.2. Tabla de variantes</h3>
        <button className={styles.addButton} onClick={handleAddVariant}>
          <Plus size={16} />
          Agregar variante
        </button>
      </div>

      {formData.variants.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No hay variantes creadas</p>
          <small>Agregue variantes para gestionar stock y precios por combinación de atributos</small>
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Atributos</th>
                <th>Precio</th>
                <th>Costo</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {formData.variants.map((variant) => (
                <tr key={variant.id}>
                  {editingId === variant.id ? (
                    <>
                      <td>
                        <input
                          type="text"
                          className={styles.editInput}
                          value={editData.sku || ''}
                          onChange={(e) => setEditData({ ...editData, sku: e.target.value })}
                        />
                      </td>
                      <td>
                        <div className={styles.attributesEdit}>
                          {variant.attributes.map((attr, idx) => {
                            const attribute = attributes.find(a => a.id === attr.attributeId);
                            if (!attribute) return null;
                            
                            if (attribute.type === 'select') {
                              return (
                                <select
                                  key={idx}
                                  className={styles.attributeSelect}
                                  value={attr.value}
                                  onChange={(e) => {
                                    const newAttrs = [...variant.attributes];
                                    newAttrs[idx].value = e.target.value;
                                    setEditData({ ...editData, attributes: newAttrs });
                                  }}
                                >
                                  <option value="">Seleccionar...</option>
                                  {attribute.values.map(val => (
                                    <option key={val.id} value={val.value}>
                                      {val.value}
                                    </option>
                                  ))}
                                </select>
                              );
                            }
                            return (
                              <input
                                key={idx}
                                type={attribute.type === 'color' ? 'color' : 'text'}
                                className={styles.attributeInput}
                                value={attr.value}
                                onChange={(e) => {
                                  const newAttrs = [...variant.attributes];
                                  newAttrs[idx].value = e.target.value;
                                  setEditData({ ...editData, attributes: newAttrs });
                                }}
                                placeholder={attribute.name}
                              />
                            );
                          })}
                        </div>
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          className={styles.editInput}
                          value={editData.price || 0}
                          onChange={(e) => setEditData({ ...editData, price: parseFloat(e.target.value) || 0 })}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          className={styles.editInput}
                          value={editData.cost || 0}
                          onChange={(e) => setEditData({ ...editData, cost: parseFloat(e.target.value) || 0 })}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          className={styles.editInput}
                          value={editData.stock || 0}
                          onChange={(e) => setEditData({ ...editData, stock: parseInt(e.target.value) || 0 })}
                        />
                      </td>
                      <td>
                        <div className={styles.actionButtons}>
                          <button
                            className={styles.saveButton}
                            onClick={() => handleSave(variant.id)}
                          >
                            Guardar
                          </button>
                          <button
                            className={styles.cancelButton}
                            onClick={handleCancel}
                          >
                            Cancelar
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className={styles.skuCell}>{variant.sku}</td>
                      <td className={styles.attributesCell}>{getAttributeDisplay(variant)}</td>
                      <td className={styles.priceCell}>${variant.price.toFixed(2)}</td>
                      <td className={styles.costCell}>${variant.cost.toFixed(2)}</td>
                      <td className={styles.stockCell}>
                        <span className={variant.stock > 0 ? styles.inStock : styles.outOfStock}>
                          {variant.stock}
                        </span>
                      </td>
                      <td>
                        <div className={styles.actionButtons}>
                          <button
                            className={styles.editButton}
                            onClick={() => handleEdit(variant)}
                            title="Editar"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            className={styles.deleteButton}
                            onClick={() => handleDelete(variant.id)}
                            title="Eliminar"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default VariantsTable;

