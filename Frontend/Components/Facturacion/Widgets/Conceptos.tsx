"use client";

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import styles from './Conceptos.module.css';

export interface Concepto {
  id: string;
  cantidad: number;
  unidad: string;
  claveProducto?: string;
  descripcion: string;
  valorUnitario: number;
  importe: number;
  descuento?: number;
}

interface ConceptosProps {
  conceptos?: Concepto[];
  onChange?: (conceptos: Concepto[]) => void;
  readOnly?: boolean;
}

const Conceptos: React.FC<ConceptosProps> = ({
  conceptos = [],
  onChange,
  readOnly = false,
}) => {
  const [items, setItems] = useState<Concepto[]>(conceptos.length > 0 ? conceptos : []);

  const handleAddConcepto = () => {
    const newConcepto: Concepto = {
      id: Date.now().toString(),
      cantidad: 1,
      unidad: 'PZA',
      descripcion: '',
      valorUnitario: 0,
      importe: 0,
    };
    const newItems = [...items, newConcepto];
    setItems(newItems);
    onChange?.(newItems);
  };

  const handleRemoveConcepto = (id: string) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    onChange?.(newItems);
  };

  const handleUpdateConcepto = (id: string, field: keyof Concepto, value: any) => {
    const newItems = items.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        // Recalculate importe
        if (field === 'cantidad' || field === 'valorUnitario' || field === 'descuento') {
          const cantidad = field === 'cantidad' ? value : item.cantidad;
          const valorUnitario = field === 'valorUnitario' ? value : item.valorUnitario;
          const descuento = field === 'descuento' ? value : (item.descuento || 0);
          updated.importe = (cantidad * valorUnitario) - descuento;
        }
        return updated;
      }
      return item;
    });
    setItems(newItems);
    onChange?.(newItems);
  };

  return (
    <div className={styles.conceptosContainer}>
      <div className={styles.header}>
        <h3 className={styles.sectionTitle}>Conceptos</h3>
        {!readOnly && (
          <button
            className={styles.addButton}
            onClick={handleAddConcepto}
            title="Agregar concepto"
          >
            <Plus size={18} />
            Agregar
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No hay conceptos agregados</p>
          {!readOnly && (
            <button className={styles.addFirstButton} onClick={handleAddConcepto}>
              Agregar primer concepto
            </button>
          )}
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.tableHeader}>Cantidad</th>
                <th className={styles.tableHeader}>Unidad</th>
                <th className={styles.tableHeader}>Clave Producto</th>
                <th className={styles.tableHeader}>Descripción</th>
                <th className={styles.tableHeader}>Valor Unitario</th>
                <th className={styles.tableHeader}>Descuento</th>
                <th className={styles.tableHeader}>Importe</th>
                {!readOnly && <th className={styles.tableHeader}>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {items.map((concepto) => (
                <tr key={concepto.id}>
                  <td className={styles.tableCell}>
                    <input
                      type="number"
                      className={styles.numberInput}
                      value={concepto.cantidad}
                      onChange={(e) => handleUpdateConcepto(concepto.id, 'cantidad', Number(e.target.value))}
                      readOnly={readOnly}
                      min="0.01"
                      step="0.01"
                    />
                  </td>
                  <td className={styles.tableCell}>
                    <input
                      type="text"
                      className={styles.textInput}
                      value={concepto.unidad}
                      onChange={(e) => handleUpdateConcepto(concepto.id, 'unidad', e.target.value)}
                      readOnly={readOnly}
                      placeholder="PZA"
                    />
                  </td>
                  <td className={styles.tableCell}>
                    <input
                      type="text"
                      className={styles.textInput}
                      value={concepto.claveProducto || ''}
                      onChange={(e) => handleUpdateConcepto(concepto.id, 'claveProducto', e.target.value)}
                      readOnly={readOnly}
                      placeholder="Clave SAT"
                    />
                  </td>
                  <td className={styles.tableCell}>
                    <input
                      type="text"
                      className={styles.textInput}
                      value={concepto.descripcion}
                      onChange={(e) => handleUpdateConcepto(concepto.id, 'descripcion', e.target.value)}
                      readOnly={readOnly}
                      placeholder="Descripción del producto o servicio"
                    />
                  </td>
                  <td className={styles.tableCell}>
                    <input
                      type="number"
                      className={styles.numberInput}
                      value={concepto.valorUnitario}
                      onChange={(e) => handleUpdateConcepto(concepto.id, 'valorUnitario', Number(e.target.value))}
                      readOnly={readOnly}
                      min="0"
                      step="0.01"
                    />
                  </td>
                  <td className={styles.tableCell}>
                    <input
                      type="number"
                      className={styles.numberInput}
                      value={concepto.descuento || 0}
                      onChange={(e) => handleUpdateConcepto(concepto.id, 'descuento', Number(e.target.value))}
                      readOnly={readOnly}
                      min="0"
                      step="0.01"
                    />
                  </td>
                  <td className={styles.tableCell}>
                    <span className={styles.importe}>
                      {new Intl.NumberFormat('es-MX', {
                        style: 'currency',
                        currency: 'MXN',
                      }).format(concepto.importe)}
                    </span>
                  </td>
                  {!readOnly && (
                    <td className={styles.tableCell}>
                      <button
                        className={styles.deleteButton}
                        onClick={() => handleRemoveConcepto(concepto.id)}
                        title="Eliminar concepto"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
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

export default Conceptos;

