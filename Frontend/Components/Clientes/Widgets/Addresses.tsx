"use client";

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import styles from './Addresses.module.css';

export interface Address {
  id: string;
  type: 'shipping' | 'billing';
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface AddressesData {
  addresses: Address[];
}

interface AddressesProps {
  data: AddressesData;
  onChange?: (data: AddressesData) => void;
  readOnly?: boolean;
}

const Addresses: React.FC<AddressesProps> = ({ 
  data, 
  onChange, 
  readOnly = false 
}) => {
  const handleAddAddress = () => {
    if (onChange && !readOnly) {
      const newAddress: Address = {
        id: `addr-${Date.now()}`,
        type: 'shipping',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        isDefault: false,
      };
      onChange({ addresses: [...data.addresses, newAddress] });
    }
  };

  const handleRemoveAddress = (id: string) => {
    if (onChange && !readOnly) {
      onChange({ addresses: data.addresses.filter(addr => addr.id !== id) });
    }
  };

  const handleAddressChange = (id: string, field: keyof Address, value: any) => {
    if (onChange && !readOnly) {
      onChange({
        addresses: data.addresses.map(addr =>
          addr.id === id ? { ...addr, [field]: value } : addr
        ),
      });
    }
  };

  return (
    <div className={styles.widget}>
      <div className={styles.widgetHeader}>
        <h3 className={styles.widgetTitle}>Direcciones</h3>
        {!readOnly && (
          <button
            className={styles.addButton}
            onClick={handleAddAddress}
            type="button"
          >
            <Plus size={18} />
            Agregar Dirección
          </button>
        )}
      </div>

      <div className={styles.addressesList}>
        {data.addresses.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No hay direcciones registradas</p>
          </div>
        ) : (
          data.addresses.map((address) => (
            <div key={address.id} className={styles.addressCard}>
              <div className={styles.addressHeader}>
                <select
                  className={styles.typeSelect}
                  value={address.type}
                  onChange={(e) => handleAddressChange(address.id, 'type', e.target.value)}
                  disabled={readOnly}
                >
                  <option value="shipping">Envío</option>
                  <option value="billing">Facturación</option>
                </select>
                {!readOnly && (
                  <button
                    className={styles.removeButton}
                    onClick={() => handleRemoveAddress(address.id)}
                    type="button"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className={styles.addressForm}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Calle</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={address.street}
                    onChange={(e) => handleAddressChange(address.id, 'street', e.target.value)}
                    readOnly={readOnly}
                    disabled={readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Ciudad</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={address.city}
                    onChange={(e) => handleAddressChange(address.id, 'city', e.target.value)}
                    readOnly={readOnly}
                    disabled={readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Estado</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={address.state}
                    onChange={(e) => handleAddressChange(address.id, 'state', e.target.value)}
                    readOnly={readOnly}
                    disabled={readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Código Postal</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={address.zipCode}
                    onChange={(e) => handleAddressChange(address.id, 'zipCode', e.target.value)}
                    readOnly={readOnly}
                    disabled={readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>País</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={address.country}
                    onChange={(e) => handleAddressChange(address.id, 'country', e.target.value)}
                    readOnly={readOnly}
                    disabled={readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={address.isDefault}
                      onChange={(e) => handleAddressChange(address.id, 'isDefault', e.target.checked)}
                      disabled={readOnly}
                    />
                    Dirección por defecto
                  </label>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Addresses;

