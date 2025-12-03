"use client";

import React, { useState } from 'react';
import { Plus, X, GripVertical } from 'lucide-react';
import styles from './Attributes.module.css';

export interface AttributeValue {
  id: string;
  value: string;
  displayOrder: number;
}

export interface Attribute {
  id: string;
  name: string;
  type: 'text' | 'color' | 'select';
  values: AttributeValue[];
  displayOrder: number;
}

export interface AttributesData {
  attributes: Attribute[];
}

interface AttributesProps {
  data?: AttributesData;
  onChange?: (data: AttributesData) => void;
}

const defaultAttributeTypes = [
  { value: 'text', label: 'Texto' },
  { value: 'color', label: 'Color' },
  { value: 'select', label: 'Selección' },
];

const Attributes: React.FC<AttributesProps> = ({ 
  data = { attributes: [] },
  onChange 
}) => {
  const [formData, setFormData] = useState<AttributesData>(data);
  const [showAddAttribute, setShowAddAttribute] = useState(false);
  const [newAttributeName, setNewAttributeName] = useState('');
  const [newAttributeType, setNewAttributeType] = useState<'text' | 'color' | 'select'>('select');

  const handleAddAttribute = () => {
    if (!newAttributeName.trim()) return;

    const newAttribute: Attribute = {
      id: `attr-${Date.now()}`,
      name: newAttributeName.trim(),
      type: newAttributeType,
      values: [],
      displayOrder: formData.attributes.length,
    };

    const newAttributes = [...formData.attributes, newAttribute];
    const newData = { attributes: newAttributes };
    setFormData(newData);
    onChange?.(newData);
    setNewAttributeName('');
    setNewAttributeType('select');
    setShowAddAttribute(false);
  };

  const handleRemoveAttribute = (id: string) => {
    const newAttributes = formData.attributes
      .filter(attr => attr.id !== id)
      .map((attr, index) => ({ ...attr, displayOrder: index }));
    const newData = { attributes: newAttributes };
    setFormData(newData);
    onChange?.(newData);
  };

  const handleAddValue = (attributeId: string, value: string) => {
    if (!value.trim()) return;

    const newAttributes = formData.attributes.map(attr => {
      if (attr.id === attributeId) {
        const newValue: AttributeValue = {
          id: `val-${Date.now()}-${Math.random()}`,
          value: value.trim(),
          displayOrder: attr.values.length,
        };
        return {
          ...attr,
          values: [...attr.values, newValue],
        };
      }
      return attr;
    });

    const newData = { attributes: newAttributes };
    setFormData(newData);
    onChange?.(newData);
  };

  const handleRemoveValue = (attributeId: string, valueId: string) => {
    const newAttributes = formData.attributes.map(attr => {
      if (attr.id === attributeId) {
        const newValues = attr.values
          .filter(val => val.id !== valueId)
          .map((val, index) => ({ ...val, displayOrder: index }));
        return { ...attr, values: newValues };
      }
      return attr;
    });

    const newData = { attributes: newAttributes };
    setFormData(newData);
    onChange?.(newData);
  };

  const handleValueInput = (attributeId: string, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const value = e.currentTarget.value;
      handleAddValue(attributeId, value);
      e.currentTarget.value = '';
    }
  };

  return (
    <div className={styles.attributesContainer}>
      <h3 className={styles.widgetTitle}>2.C.1. Atributos</h3>
      
      <div className={styles.attributesList}>
        {formData.attributes.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No hay atributos definidos</p>
            <small>Agregue atributos como talla, color, material, etc.</small>
          </div>
        ) : (
          formData.attributes.map((attribute) => (
            <div key={attribute.id} className={styles.attributeItem}>
              <div className={styles.attributeHeader}>
                <div className={styles.attributeInfo}>
                  <GripVertical className={styles.dragHandle} size={16} />
                  <span className={styles.attributeName}>{attribute.name}</span>
                  <span className={styles.attributeType}>
                    {defaultAttributeTypes.find(t => t.value === attribute.type)?.label}
                  </span>
                </div>
                <button
                  className={styles.removeButton}
                  onClick={() => handleRemoveAttribute(attribute.id)}
                  title="Eliminar atributo"
                >
                  <X size={16} />
                </button>
              </div>

              <div className={styles.valuesSection}>
                {attribute.type === 'select' && (
                  <>
                    <div className={styles.valuesList}>
                      {attribute.values.map((val) => (
                        <div key={val.id} className={styles.valueTag}>
                          <span>{val.value}</span>
                          <button
                            className={styles.removeValueButton}
                            onClick={() => handleRemoveValue(attribute.id, val.id)}
                            title="Eliminar valor"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <input
                      type="text"
                      className={styles.valueInput}
                      placeholder="Agregar valor (presione Enter)"
                      onKeyDown={(e) => handleValueInput(attribute.id, e)}
                    />
                  </>
                )}
                {attribute.type === 'color' && (
                  <div className={styles.colorInfo}>
                    <small>Los colores se pueden seleccionar desde la tabla de variantes</small>
                  </div>
                )}
                {attribute.type === 'text' && (
                  <div className={styles.textInfo}>
                    <small>Valor libre de texto para cada variante</small>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className={styles.addAttributeSection}>
        {!showAddAttribute ? (
          <button
            className={styles.addButton}
            onClick={() => setShowAddAttribute(true)}
          >
            <Plus size={16} />
            Agregar atributo
          </button>
        ) : (
          <div className={styles.addAttributeForm}>
            <input
              type="text"
              className={styles.attributeNameInput}
              placeholder="Nombre del atributo (ej: Talla, Color, Material)"
              value={newAttributeName}
              onChange={(e) => setNewAttributeName(e.target.value)}
              autoFocus
            />
            <select
              className={styles.attributeTypeSelect}
              value={newAttributeType}
              onChange={(e) => setNewAttributeType(e.target.value as 'text' | 'color' | 'select')}
            >
              {defaultAttributeTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <div className={styles.addAttributeActions}>
              <button
                className={styles.confirmButton}
                onClick={handleAddAttribute}
                disabled={!newAttributeName.trim()}
              >
                Agregar
              </button>
              <button
                className={styles.cancelButton}
                onClick={() => {
                  setShowAddAttribute(false);
                  setNewAttributeName('');
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attributes;

