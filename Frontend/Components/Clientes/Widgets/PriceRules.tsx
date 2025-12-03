"use client";

import React, { useState } from 'react';
import { Plus, Trash2, Percent } from 'lucide-react';
import styles from './PriceRules.module.css';

export interface PriceRule {
  id: string;
  productCategory?: string;
  discount: number;
  minQuantity?: number;
}

export interface PriceRulesData {
  rules: PriceRule[];
}

interface PriceRulesProps {
  data: PriceRulesData;
  onChange?: (data: PriceRulesData) => void;
  categories?: string[];
  readOnly?: boolean;
}

const PriceRules: React.FC<PriceRulesProps> = ({
  data,
  onChange,
  categories = [],
  readOnly = false,
}) => {
  const handleAddRule = () => {
    if (onChange && !readOnly) {
      const newRule: PriceRule = {
        id: `rule-${Date.now()}`,
        discount: 0,
      };
      onChange({ rules: [...data.rules, newRule] });
    }
  };

  const handleRemoveRule = (id: string) => {
    if (onChange && !readOnly) {
      onChange({ rules: data.rules.filter(rule => rule.id !== id) });
    }
  };

  const handleRuleChange = (id: string, field: keyof PriceRule, value: any) => {
    if (onChange && !readOnly) {
      onChange({
        rules: data.rules.map(rule =>
          rule.id === id ? { ...rule, [field]: value } : rule
        ),
      });
    }
  };

  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <div className={styles.iconContainer}>
          <Percent size={24} className={styles.icon} />
        </div>
        <h3 className={styles.widgetTitle}>Reglas de Precio</h3>
        {!readOnly && (
          <button
            className={styles.addButton}
            onClick={handleAddRule}
            type="button"
          >
            <Plus size={18} />
            Agregar Regla
          </button>
        )}
      </div>

      {data.rules.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No hay reglas de precio configuradas</p>
        </div>
      ) : (
        <div className={styles.rulesList}>
          {data.rules.map((rule) => (
            <div key={rule.id} className={styles.ruleCard}>
              <div className={styles.ruleHeader}>
                <h4 className={styles.ruleTitle}>Regla de Descuento</h4>
                {!readOnly && (
                  <button
                    className={styles.removeButton}
                    onClick={() => handleRemoveRule(rule.id)}
                    type="button"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className={styles.ruleForm}>
                {categories.length > 0 && (
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Categoría de Producto</label>
                    <select
                      className={styles.select}
                      value={rule.productCategory || ''}
                      onChange={(e) => handleRuleChange(rule.id, 'productCategory', e.target.value || undefined)}
                      disabled={readOnly}
                    >
                      <option value="">Todas las categorías</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className={styles.formGroup}>
                  <label className={styles.label}>Descuento (%)</label>
                  <input
                    type="number"
                    className={styles.input}
                    value={rule.discount}
                    onChange={(e) => handleRuleChange(rule.id, 'discount', Number(e.target.value))}
                    min="0"
                    max="100"
                    step="0.1"
                    disabled={readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Cantidad Mínima (opcional)</label>
                  <input
                    type="number"
                    className={styles.input}
                    value={rule.minQuantity || ''}
                    onChange={(e) => handleRuleChange(rule.id, 'minQuantity', e.target.value ? Number(e.target.value) : undefined)}
                    min="1"
                    disabled={readOnly}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PriceRules;

