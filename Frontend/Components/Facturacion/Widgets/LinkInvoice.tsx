"use client";

import React, { useState } from 'react';
import { Search, Link2, X } from 'lucide-react';
import styles from './LinkInvoice.module.css';

export interface LinkedInvoice {
  folio: string;
  fecha: string;
  monto: number;
  saldo: number;
}

interface LinkInvoiceProps {
  linkedInvoice?: LinkedInvoice;
  onLink?: (folio: string) => void;
  onUnlink?: () => void;
  readOnly?: boolean;
}

const LinkInvoice: React.FC<LinkInvoiceProps> = ({
  linkedInvoice,
  onLink,
  onUnlink,
  readOnly = false,
}) => {
  const [searchFolio, setSearchFolio] = useState('');

  const handleSearch = () => {
    if (searchFolio && onLink) {
      onLink(searchFolio);
      setSearchFolio('');
    }
  };

  const handleUnlink = () => {
    if (onUnlink) {
      onUnlink();
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>Vincular Factura Original</h3>
      {linkedInvoice ? (
        <div className={styles.linkedInvoice}>
          <div className={styles.linkedInfo}>
            <div className={styles.infoRow}>
              <span className={styles.label}>Folio:</span>
              <span className={styles.value}>{linkedInvoice.folio}</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Fecha:</span>
              <span className={styles.value}>
                {new Date(linkedInvoice.fecha).toLocaleDateString('es-MX')}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Monto:</span>
              <span className={styles.value}>
                {new Intl.NumberFormat('es-MX', {
                  style: 'currency',
                  currency: 'MXN',
                }).format(linkedInvoice.monto)}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Saldo:</span>
              <span className={styles.value}>
                {new Intl.NumberFormat('es-MX', {
                  style: 'currency',
                  currency: 'MXN',
                }).format(linkedInvoice.saldo)}
              </span>
            </div>
          </div>
          {!readOnly && (
            <button
              className={styles.unlinkButton}
              onClick={handleUnlink}
              title="Desvincular factura"
            >
              <X size={18} />
              Desvincular
            </button>
          )}
        </div>
      ) : (
        <div className={styles.searchSection}>
          <p className={styles.description}>
            Busca y vincula la factura original relacionada con esta nota de crédito.
          </p>
          <div className={styles.searchGroup}>
            <input
              type="text"
              className={styles.input}
              value={searchFolio}
              onChange={(e) => setSearchFolio(e.target.value)}
              placeholder="Ingresa el folio de la factura"
              disabled={readOnly}
            />
            <button
              className={styles.searchButton}
              onClick={handleSearch}
              disabled={readOnly || !searchFolio}
            >
              <Search size={18} />
              Buscar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LinkInvoice;

