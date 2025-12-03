"use client";

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import styles from './CreateCreditNote.module.css';

export interface CreditNoteFormData {
  facturaOriginal: string;
  motivo: string;
  conceptos: Array<{
    id: string;
    descripcion: string;
    cantidad: number;
    valorUnitario: number;
    importe: number;
  }>;
}

interface CreateCreditNoteProps {
  onSubmit?: (data: CreditNoteFormData) => void;
  onCancel?: () => void;
}

const CreateCreditNote: React.FC<CreateCreditNoteProps> = ({
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CreditNoteFormData>({
    facturaOriginal: '',
    motivo: '',
    conceptos: [],
  });

  const handleSearchInvoice = () => {
    // TODO: Implement invoice search
    console.log('Search invoice');
  };

  const handleAddConcepto = () => {
    const newConcepto = {
      id: Date.now().toString(),
      descripcion: '',
      cantidad: 1,
      valorUnitario: 0,
      importe: 0,
    };
    setFormData({
      ...formData,
      conceptos: [...formData.conceptos, newConcepto],
    });
  };

  const handleUpdateConcepto = (id: string, field: string, value: any) => {
    const newConceptos = formData.conceptos.map(concepto => {
      if (concepto.id === id) {
        const updated = { ...concepto, [field]: value };
        if (field === 'cantidad' || field === 'valorUnitario') {
          updated.importe = updated.cantidad * updated.valorUnitario;
        }
        return updated;
      }
      return concepto;
    });
    setFormData({ ...formData, conceptos: newConceptos });
  };

  const handleRemoveConcepto = (id: string) => {
    setFormData({
      ...formData,
      conceptos: formData.conceptos.filter(c => c.id !== id),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  const total = formData.conceptos.reduce((sum, c) => sum + c.importe, 0);

  return (
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>Crear Nota de Crédito</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Factura Original</label>
          <div className={styles.searchGroup}>
            <input
              type="text"
              className={styles.input}
              value={formData.facturaOriginal}
              onChange={(e) => setFormData({ ...formData, facturaOriginal: e.target.value })}
              placeholder="Folio de la factura original"
            />
            <button
              type="button"
              className={styles.searchButton}
              onClick={handleSearchInvoice}
            >
              <Search size={18} />
              Buscar
            </button>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Motivo</label>
          <select
            className={styles.select}
            value={formData.motivo}
            onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
            required
          >
            <option value="">Seleccionar motivo</option>
            <option value="01">Devolución de mercancía</option>
            <option value="02">Anulación de factura</option>
            <option value="03">Rebaja o bonificación</option>
            <option value="04">Descuento por volumen</option>
            <option value="05">Corrección de factura</option>
            <option value="06">Devolución parcial</option>
          </select>
        </div>

        <div className={styles.conceptosSection}>
          <div className={styles.conceptosHeader}>
            <h4 className={styles.subtitle}>Conceptos</h4>
            <button
              type="button"
              className={styles.addButton}
              onClick={handleAddConcepto}
            >
              + Agregar Concepto
            </button>
          </div>

          {formData.conceptos.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No hay conceptos agregados</p>
              <button
                type="button"
                className={styles.addFirstButton}
                onClick={handleAddConcepto}
              >
                Agregar primer concepto
              </button>
            </div>
          ) : (
            <div className={styles.conceptosTable}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Descripción</th>
                    <th>Cantidad</th>
                    <th>Valor Unitario</th>
                    <th>Importe</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.conceptos.map((concepto) => (
                    <tr key={concepto.id}>
                      <td>
                        <input
                          type="text"
                          className={styles.tableInput}
                          value={concepto.descripcion}
                          onChange={(e) => handleUpdateConcepto(concepto.id, 'descripcion', e.target.value)}
                          placeholder="Descripción"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          className={styles.tableInput}
                          value={concepto.cantidad}
                          onChange={(e) => handleUpdateConcepto(concepto.id, 'cantidad', Number(e.target.value))}
                          min="0.01"
                          step="0.01"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          className={styles.tableInput}
                          value={concepto.valorUnitario}
                          onChange={(e) => handleUpdateConcepto(concepto.id, 'valorUnitario', Number(e.target.value))}
                          min="0"
                          step="0.01"
                        />
                      </td>
                      <td>
                        <span className={styles.importe}>
                          {new Intl.NumberFormat('es-MX', {
                            style: 'currency',
                            currency: 'MXN',
                          }).format(concepto.importe)}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={styles.deleteButton}
                          onClick={() => handleRemoveConcepto(concepto.id)}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className={styles.total}>
                <span>Total: </span>
                <strong>
                  {new Intl.NumberFormat('es-MX', {
                    style: 'currency',
                    currency: 'MXN',
                  }).format(total)}
                </strong>
              </div>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelButton} onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className={styles.submitButton} disabled={!formData.facturaOriginal || !formData.motivo || formData.conceptos.length === 0}>
            Generar Nota de Crédito
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCreditNote;

