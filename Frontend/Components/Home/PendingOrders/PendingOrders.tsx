"use client";

import React from 'react';
import styles from './PendingOrders.module.css';

interface Order {
  id: string;
  customer: string;
  amount: number;
  items: number;
  time: string;
}

interface PendingOrdersProps {
  orders: Order[];
}

const PendingOrders: React.FC<PendingOrdersProps> = ({ orders }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Órdenes Pendientes de Procesar</h2>
        <span className={styles.badge}>{orders.length}</span>
      </div>
      <div className={styles.pendingOrdersList}>
        {orders.map((order) => (
          <div key={order.id} className={styles.pendingOrderItem}>
            <div className={styles.pendingOrderHeader}>
              <span className={styles.pendingOrderId}>{order.id}</span>
              <span className={styles.pendingOrderTime}>{order.time}</span>
            </div>
            <p className={styles.pendingOrderCustomer}>{order.customer}</p>
            <div className={styles.pendingOrderFooter}>
              <span className={styles.pendingOrderItems}>{order.items} items</span>
              <span className={styles.pendingOrderAmount}>${order.amount.toLocaleString('es-ES')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PendingOrders;

