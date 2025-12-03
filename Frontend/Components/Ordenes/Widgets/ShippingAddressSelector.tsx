"use client";

import React, { useState } from 'react';
import { MapPin, Plus } from 'lucide-react';
import styles from './ShippingAddressSelector.module.css';

interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}

interface ShippingAddressSelectorProps {
  addresses?: Address[];
  selectedAddress?: Address | null;
  onSelectAddress?: (address: Address) => void;
  onCreateNew?: () => void;
}

const ShippingAddressSelector: React.FC<ShippingAddressSelectorProps> = ({
  addresses = [],
  selectedAddress,
  onSelectAddress,
  onCreateNew,
}) => {
  return (
    <div className={styles.shippingAddressContainer}>
      <h3 className={styles.sectionTitle}>
        <MapPin size={18} />
        Dirección de Envío
      </h3>
      
      <div className={styles.addressesContent}>
        {selectedAddress ? (
          <div className={styles.selectedAddress}>
            <div className={styles.addressInfo}>
              <p className={styles.addressStreet}>{selectedAddress.street}</p>
              <p className={styles.addressCity}>
                {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode}
              </p>
              <p className={styles.addressCountry}>{selectedAddress.country}</p>
            </div>
            <button
              className={styles.changeButton}
              onClick={() => onSelectAddress?.(null as any)}
            >
              Cambiar
            </button>
          </div>
        ) : (
          <div className={styles.addressesList}>
            {addresses.length > 0 ? (
              addresses.map((address) => (
                <button
                  key={address.id}
                  className={`${styles.addressOption} ${address.isDefault ? styles.addressOptionDefault : ''}`}
                  onClick={() => onSelectAddress?.(address)}
                >
                  <div className={styles.addressOptionContent}>
                    <p className={styles.addressOptionStreet}>{address.street}</p>
                    <p className={styles.addressOptionCity}>
                      {address.city}, {address.state} {address.zipCode}
                    </p>
                    <p className={styles.addressOptionCountry}>{address.country}</p>
                    {address.isDefault && (
                      <span className={styles.defaultBadge}>Por defecto</span>
                    )}
                  </div>
                </button>
              ))
            ) : (
              <div className={styles.noAddresses}>
                <p>No hay direcciones guardadas</p>
              </div>
            )}
            
            {onCreateNew && (
              <button
                className={styles.createNewButton}
                onClick={onCreateNew}
              >
                <Plus size={18} />
                Agregar Nueva Dirección
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShippingAddressSelector;

