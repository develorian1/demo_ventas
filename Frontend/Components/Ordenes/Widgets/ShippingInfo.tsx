"use client";

import React from 'react';
import { Truck, MapPin, Package } from 'lucide-react';
import styles from './ShippingInfo.module.css';

interface ShippingInfoProps {
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  courier?: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const ShippingInfo: React.FC<ShippingInfoProps> = ({
  address,
  courier,
  trackingNumber,
  estimatedDelivery,
}) => {
  return (
    <div className={styles.shippingInfoContainer}>
      <h3 className={styles.sectionTitle}>
        <Truck size={18} />
        Información de Envío
      </h3>
      
      <div className={styles.shippingDetails}>
        <div className={styles.addressSection}>
          <div className={styles.addressHeader}>
            <MapPin size={16} />
            <span className={styles.addressTitle}>Dirección de Envío</span>
          </div>
          <div className={styles.addressContent}>
            <p>{address.street}</p>
            <p>{address.city}, {address.state} {address.zipCode}</p>
            <p>{address.country}</p>
          </div>
        </div>

        {courier && (
          <div className={styles.infoRow}>
            <span className={styles.label}>
              <Package size={16} />
              Paquetería:
            </span>
            <span className={styles.value}>{courier}</span>
          </div>
        )}

        {trackingNumber && (
          <div className={styles.infoRow}>
            <span className={styles.label}>Guía de Rastreo:</span>
            <span className={styles.trackingNumber}>{trackingNumber}</span>
          </div>
        )}

        {estimatedDelivery && (
          <div className={styles.infoRow}>
            <span className={styles.label}>Entrega Estimada:</span>
            <span className={styles.value}>
              {new Date(estimatedDelivery).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShippingInfo;

