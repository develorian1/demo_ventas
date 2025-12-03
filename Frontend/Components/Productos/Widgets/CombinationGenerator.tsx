"use client";

import React, { useState, useMemo } from 'react';
import { Zap, CheckCircle, AlertCircle } from 'lucide-react';
import styles from './CombinationGenerator.module.css';

export interface Attribute {
  id: string;
  name: string;
  values: Array<{ id: string; value: string }>;
}

interface CombinationGeneratorProps {
  attributes: Attribute[];
  onGenerate?: (combinations: Array<{
    attributes: Array<{ attributeId: string; attributeName: string; value: string }>;
    sku: string;
    price: number;
    cost: number;
    stock: number;
  }>) => void;
}

const CombinationGenerator: React.FC<CombinationGeneratorProps> = ({ 
  attributes,
  onGenerate 
}) => {
  const [basePrice, setBasePrice] = useState(0);
  const [baseCost, setBaseCost] = useState(0);
  const [baseStock, setBaseStock] = useState(0);
  const [skuPrefix, setSkuPrefix] = useState('SKU');
  const [generatedCombinations, setGeneratedCombinations] = useState<Array<{
    attributes: Array<{ attributeId: string; attributeName: string; value: string }>;
    sku: string;
    price: number;
    cost: number;
    stock: number;
  }>>([]);

  // Calculate total possible combinations
  const totalCombinations = useMemo(() => {
    if (attributes.length === 0) return 0;
    return attributes.reduce((total, attr) => {
      return total * Math.max(attr.values.length, 1);
    }, 1);
  }, [attributes]);

  // Generate all combinations
  const generateCombinations = () => {
    if (attributes.length === 0 || totalCombinations === 0) {
      alert('Debe definir atributos con valores para generar combinaciones');
      return;
    }

    if (totalCombinations > 100) {
      const confirm = window.confirm(
        `Se generarán ${totalCombinations} combinaciones. Esto puede tardar un momento. ¿Desea continuar?`
      );
      if (!confirm) return;
    }

    const combinations: Array<{
      attributes: Array<{ attributeId: string; attributeName: string; value: string }>;
      sku: string;
      price: number;
      cost: number;
      stock: number;
    }> = [];

    // Recursive function to generate all combinations
    const generate = (currentAttrs: Array<{ attributeId: string; attributeName: string; value: string }>, index: number) => {
      if (index === attributes.length) {
        // Generate SKU based on attribute values
        const skuSuffix = currentAttrs
          .map(attr => attr.value.substring(0, 3).toUpperCase())
          .join('-');
        const sku = `${skuPrefix}-${skuSuffix}`;

        combinations.push({
          attributes: currentAttrs,
          sku,
          price: basePrice,
          cost: baseCost,
          stock: baseStock,
        });
        return;
      }

      const attribute = attributes[index];
      if (attribute.values.length === 0) {
        // If no values, create one combination with empty value
        generate([...currentAttrs, {
          attributeId: attribute.id,
          attributeName: attribute.name,
          value: '',
        }], index + 1);
      } else {
        attribute.values.forEach(value => {
          generate([...currentAttrs, {
            attributeId: attribute.id,
            attributeName: attribute.name,
            value: value.value,
          }], index + 1);
        });
      }
    };

    generate([], 0);
    setGeneratedCombinations(combinations);
    onGenerate?.(combinations);
  };

  const handleApply = () => {
    if (generatedCombinations.length === 0) {
      alert('Primero debe generar las combinaciones');
      return;
    }
    onGenerate?.(generatedCombinations);
  };

  const hasAttributes = attributes.length > 0;
  const hasValues = attributes.every(attr => attr.values.length > 0);

  return (
    <div className={styles.combinationGeneratorContainer}>
      <h3 className={styles.widgetTitle}>2.C.3. Generador de combinaciones</h3>
      
      <div className={styles.infoSection}>
        {hasAttributes && hasValues ? (
          <div className={styles.successInfo}>
            <CheckCircle size={20} />
            <div>
              <strong>{totalCombinations} combinaciones</strong> se generarán
              <small>basadas en {attributes.length} atributo(s) definido(s)</small>
            </div>
          </div>
        ) : (
          <div className={styles.warningInfo}>
            <AlertCircle size={20} />
            <div>
              <strong>No hay atributos definidos</strong>
              <small>Defina atributos con valores en el widget de Atributos para generar combinaciones</small>
            </div>
          </div>
        )}
      </div>

      {hasAttributes && hasValues && (
        <>
          <div className={styles.formSection}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="sku-prefix" className={styles.label}>
                  Prefijo SKU
                </label>
                <input
                  id="sku-prefix"
                  type="text"
                  className={styles.input}
                  value={skuPrefix}
                  onChange={(e) => setSkuPrefix(e.target.value)}
                  placeholder="SKU"
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="base-price" className={styles.label}>
                  Precio base
                </label>
                <input
                  id="base-price"
                  type="number"
                  step="0.01"
                  className={styles.input}
                  value={basePrice || ''}
                  onChange={(e) => setBasePrice(parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="base-cost" className={styles.label}>
                  Costo base
                </label>
                <input
                  id="base-cost"
                  type="number"
                  step="0.01"
                  className={styles.input}
                  value={baseCost || ''}
                  onChange={(e) => setBaseCost(parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="base-stock" className={styles.label}>
                  Stock base
                </label>
                <input
                  id="base-stock"
                  type="number"
                  className={styles.input}
                  value={baseStock || ''}
                  onChange={(e) => setBaseStock(parseInt(e.target.value) || 0)}
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          <div className={styles.actionsSection}>
            <button
              className={styles.generateButton}
              onClick={generateCombinations}
              disabled={!hasAttributes || !hasValues}
            >
              <Zap size={16} />
              Generar {totalCombinations} combinaciones
            </button>
          </div>

          {generatedCombinations.length > 0 && (
            <div className={styles.resultsSection}>
              <div className={styles.resultsHeader}>
                <span className={styles.resultsCount}>
                  {generatedCombinations.length} combinaciones generadas
                </span>
                <button
                  className={styles.applyButton}
                  onClick={handleApply}
                >
                  Aplicar a tabla de variantes
                </button>
              </div>
              <div className={styles.previewList}>
                {generatedCombinations.slice(0, 10).map((combo, index) => (
                  <div key={index} className={styles.previewItem}>
                    <span className={styles.previewSku}>{combo.sku}</span>
                    <span className={styles.previewAttrs}>
                      {combo.attributes.map(attr => `${attr.attributeName}: ${attr.value}`).join(', ')}
                    </span>
                  </div>
                ))}
                {generatedCombinations.length > 10 && (
                  <div className={styles.moreItems}>
                    ... y {generatedCombinations.length - 10} más
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CombinationGenerator;

