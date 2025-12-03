"use client";

import React from 'react';
import { User, MapPin, Phone, Mail } from 'lucide-react';
import styles from './ClientInfo.module.css';

interface ClientInfoProps {
  customerName: string;
  customerId: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  phone?: string;
  email?: string;
}

const ClientInfo: React.FC<ClientInfoProps> = ({
  customerName,
  customerId,
  address,
  phone,
  email,
}) => {
  return (
    <div className={styles.clientInfoContainer}>
      <h3 className={styles.sectionTitle}>
        <User size={18} />
        Información del Cliente
      </h3>
      
      <div className={styles.clientDetails}>
        <div className={styles.clientName}>
          <span className={styles.label}>Cliente:</span>
          <span className={styles.value}>{customerName}</span>
        </div>
        <div className={styles.clientId}>
          <span className={styles.label}>ID:</span>
          <span className={styles.value}>{customerId}</span>
        </div>

        {address && (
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
        )}

        <div className={styles.contactInfo}>
          {phone && (
            <div className={styles.contactItem}>
              <Phone size={16} />
              <span>{phone}</span>
            </div>
          )}
          {email && (
            <div className={styles.contactItem}>
              <Mail size={16} />
              <span>{email}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientInfo;

