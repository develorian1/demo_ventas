"use client";

import React, { useState, useMemo } from 'react';
import TabControl, { Tab } from '../Layout/tabControl';
import OrderSearchBar from './Widgets/OrderSearchBar';
import OrderFilters, { OrderFilterValues } from './Widgets/OrderFilters';
import OrdersTable, { Order } from './Widgets/OrdersTable';
import QuickView from './Widgets/QuickView';
import BulkActions, { ExportFormat } from './Widgets/BulkActions';
import Pagination from '../Productos/Widgets/Pagination';
import OrderHeader from './Widgets/OrderHeader';
import ClientInfo from './Widgets/ClientInfo';
import ProductLines, { ProductLine } from './Widgets/ProductLines';
import FinancialSummary from './Widgets/FinancialSummary';
import PaymentInfo from './Widgets/PaymentInfo';
import ShippingInfo from './Widgets/ShippingInfo';
import OrderNotes from './Widgets/OrderNotes';
import StatusHistory from './Widgets/StatusHistory';
import OrderActions from './Widgets/OrderActions';
import ClientSelector from './Widgets/ClientSelector';
import ProductSearch, { Product } from './Widgets/ProductSearch';
import OrderCart, { CartItem } from './Widgets/OrderCart';
import OrderDiscounts from './Widgets/OrderDiscounts';
import PaymentMethodSelector from './Widgets/PaymentMethodSelector';
import ShippingAddressSelector from './Widgets/ShippingAddressSelector';
import OrderSummary from './Widgets/OrderSummary';
import styles from './Ordenes.module.css';

// Sample data - replace with actual API call
const sampleOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-001',
    customer: 'Cliente A',
    customerId: 'CUST-001',
    date: '2024-01-15T10:30:00',
    status: 'pending',
    amount: 1250.50,
    items: 3,
    paymentStatus: 'pending',
  },
  {
    id: '2',
    orderNumber: 'ORD-002',
    customer: 'Cliente B',
    customerId: 'CUST-002',
    date: '2024-01-14T14:20:00',
    status: 'processing',
    amount: 890.00,
    items: 2,
    paymentStatus: 'paid',
  },
  {
    id: '3',
    orderNumber: 'ORD-003',
    customer: 'Cliente C',
    customerId: 'CUST-003',
    date: '2024-01-13T09:15:00',
    status: 'shipped',
    amount: 2100.75,
    items: 5,
    paymentStatus: 'paid',
  },
];

const sampleProducts: Product[] = [
  { id: '1', name: 'Producto A', sku: 'SKU-001', price: 99.99, stock: 50 },
  { id: '2', name: 'Producto B', sku: 'SKU-002', price: 149.99, stock: 30 },
  { id: '3', name: 'Producto C', sku: 'SKU-003', price: 79.99, stock: 100 },
];

// Tab 6.A — Listado de Órdenes
const ListadoOrdenes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<OrderFilterValues>({ status: 'all' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [quickViewOrder, setQuickViewOrder] = useState<Order | null>(null);

  // Filter and search orders
  const filteredOrders = useMemo(() => {
    let result = [...sampleOrders];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (order) =>
          order.orderNumber.toLowerCase().includes(query) ||
          order.customer.toLowerCase().includes(query)
      );
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter((order) => order.status === filters.status);
    }

    if (filters.dateFrom) {
      result = result.filter((order) => new Date(order.date) >= new Date(filters.dateFrom!));
    }

    if (filters.dateTo) {
      result = result.filter((order) => new Date(order.date) <= new Date(filters.dateTo!));
    }

    if (filters.minAmount !== undefined) {
      result = result.filter((order) => order.amount >= filters.minAmount!);
    }

    if (filters.maxAmount !== undefined) {
      result = result.filter((order) => order.amount <= filters.maxAmount!);
    }

    return result;
  }, [searchQuery, filters]);

  // Paginate orders
  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredOrders.slice(startIndex, endIndex);
  }, [filteredOrders, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: OrderFilterValues) => {
    setFilters(newFilters);
  };

  const handleSelectOrder = (orderId: string) => {
    setSelectedOrders((prev) =>
      prev.includes(orderId) ? prev.filter((id) => id !== orderId) : [...prev, orderId]
    );
  };

  const handleSelectAll = (selected: boolean) => {
    setSelectedOrders(selected ? paginatedOrders.map((o) => o.id) : []);
  };

  const handleView = (order: Order) => {
    setQuickViewOrder(order);
  };

  const handleStatusChange = (status: string) => {
    // TODO: Implement bulk status change
    console.log('Changing status to:', status, 'for orders:', selectedOrders);
    alert(`Se cambiará el estado a "${status}" para ${selectedOrders.length} orden(es)`);
  };

  const handleExport = (format: ExportFormat) => {
    // TODO: Implement export
    console.log(`Exporting to ${format}`, filteredOrders);
    alert(`Funcionalidad de exportación a ${format.toUpperCase()} será implementada próximamente`);
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Listado de Órdenes</h2>
      
      {/* 6.A.1. Barra de búsqueda */}
      <OrderSearchBar onSearch={handleSearch} />

      {/* 6.A.2. Filtros */}
      <OrderFilters onFilterChange={handleFilterChange} />

      {/* 6.A.5. Acciones masivas */}
      <BulkActions
        selectedCount={selectedOrders.length}
        onStatusChange={handleStatusChange}
        onExport={handleExport}
        onClearSelection={() => setSelectedOrders([])}
      />

      {/* 6.A.3. Tabla de órdenes */}
      <OrdersTable
        orders={paginatedOrders}
        onView={handleView}
        selectedOrders={selectedOrders}
        onSelectOrder={handleSelectOrder}
        onSelectAll={handleSelectAll}
      />

      {/* Paginación */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredOrders.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={setItemsPerPage}
      />

      {/* 6.A.4. Vista rápida */}
      {quickViewOrder && (
        <QuickView
          order={quickViewOrder}
          onClose={() => setQuickViewOrder(null)}
          onViewFull={() => {
            // TODO: Navigate to detail page
            console.log('View full order:', quickViewOrder);
          }}
        />
      )}
    </div>
  );
};

// Tab 6.B — Detalle de Orden
const DetalleOrden = () => {
  // Sample order data - in real app, this would come from route params or state
  const order: Order = sampleOrders[0];
  const productLines: ProductLine[] = [
    {
      id: '1',
      productId: '1',
      productName: 'Producto A',
      sku: 'SKU-001',
      quantity: 2,
      unitPrice: 99.99,
      discount: 10,
      total: 179.98,
    },
    {
      id: '2',
      productId: '2',
      productName: 'Producto B',
      sku: 'SKU-002',
      quantity: 1,
      unitPrice: 149.99,
      discount: 0,
      total: 149.99,
    },
  ];

  const subtotal = productLines.reduce((sum, line) => sum + line.total, 0);
  const discounts = productLines.reduce((sum, line) => sum + (line.total * line.discount / 100), 0);
  const taxes = (subtotal - discounts) * 0.16; // 16% tax
  const total = subtotal - discounts + taxes;

  return (
    <div className={styles.tabContent}>
      {/* 6.B.1. Encabezado */}
      <OrderHeader
        orderNumber={order.orderNumber}
        date={order.date}
        status={order.status}
      />

      <div className={styles.detailGrid}>
        <div>
          {/* 6.B.2. Información del cliente */}
          <ClientInfo
            customerName={order.customer}
            customerId={order.customerId}
            address={{
              street: 'Calle Principal 123',
              city: 'Ciudad',
              state: 'Estado',
              zipCode: '12345',
              country: 'México',
            }}
            phone="+52 123 456 7890"
            email="cliente@example.com"
          />

          {/* 6.B.3. Líneas de producto */}
          <ProductLines lines={productLines} />

          {/* 6.B.7. Notas */}
          <OrderNotes
            customerNotes={[
              {
                id: '1',
                type: 'customer',
                content: 'Por favor entregar antes del mediodía',
                date: '2024-01-15T10:30:00',
              },
            ]}
            internalNotes={[
              {
                id: '2',
                type: 'internal',
                content: 'Cliente VIP, priorizar envío',
                author: 'Admin',
                date: '2024-01-15T10:35:00',
              },
            ]}
          />

          {/* 6.B.8. Historial de estados */}
          <StatusHistory
            history={[
              {
                id: '1',
                status: 'pending',
                date: '2024-01-15T10:30:00',
                user: 'Sistema',
              },
              {
                id: '2',
                status: 'processing',
                date: '2024-01-15T11:00:00',
                user: 'Admin',
                note: 'Orden confirmada',
              },
            ]}
          />
        </div>

        <div>
          {/* 6.B.4. Resumen financiero */}
          <FinancialSummary
            subtotal={subtotal}
            discounts={discounts}
            taxes={taxes}
            shipping={0}
            total={total}
          />

          {/* 6.B.5. Información de pago */}
          <PaymentInfo
            method="Tarjeta de Crédito"
            status={order.paymentStatus}
            transactionId="TXN-123456"
            paidAmount={total}
            totalAmount={total}
            paymentDate="2024-01-15T12:00:00"
          />

          {/* 6.B.6. Información de envío */}
          <ShippingInfo
            address={{
              street: 'Calle Principal 123',
              city: 'Ciudad',
              state: 'Estado',
              zipCode: '12345',
              country: 'México',
            }}
            courier="FedEx"
            trackingNumber="FX123456789"
            estimatedDelivery="2024-01-20"
          />

          {/* 6.B.9. Acciones */}
          <OrderActions
            onInvoice={() => console.log('Invoice')}
            onSend={() => console.log('Send')}
            onCancel={() => console.log('Cancel')}
            onExport={() => console.log('Export')}
          />
        </div>
      </div>
    </div>
  );
};

// Tab 6.C — Crear Orden Manual
const CrearOrdenManual = () => {
  const [selectedClient, setSelectedClient] = useState<any>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [discountType, setDiscountType] = useState<'coupon' | 'manual' | undefined>();
  const [couponCode, setCouponCode] = useState<string>();
  const [manualDiscount, setManualDiscount] = useState<number>();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>();
  const [selectedAddress, setSelectedAddress] = useState<any>(null);

  const handleAddProduct = (product: Product, quantity: number) => {
    const discount = 0;
    const total = product.price * quantity * (1 - discount / 100);
    const newItem: CartItem = {
      id: `item-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      quantity,
      unitPrice: product.price,
      discount,
      total,
    };
    setCartItems([...cartItems, newItem]);
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    setCartItems((items) =>
      items.map((item) => {
        if (item.id === itemId) {
          const total = item.unitPrice * quantity * (1 - item.discount / 100);
          return { ...item, quantity, total };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((items) => items.filter((item) => item.id !== itemId));
  };

  const handleUpdateDiscount = (itemId: string, discount: number) => {
    setCartItems((items) =>
      items.map((item) => {
        if (item.id === itemId) {
          const total = item.unitPrice * item.quantity * (1 - discount / 100);
          return { ...item, discount, total };
        }
        return item;
      })
    );
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0);
  const discounts = discountType === 'manual' ? (manualDiscount || 0) : 0;
  const taxes = (subtotal - discounts) * 0.16;
  const shipping = 0;
  const total = subtotal - discounts + taxes + shipping;

  const canConfirm = selectedClient && cartItems.length > 0 && selectedPaymentMethod && selectedAddress;

  const handleConfirm = () => {
    // TODO: Implement order creation
    console.log('Creating order:', {
      client: selectedClient,
      items: cartItems,
      paymentMethod: selectedPaymentMethod,
      address: selectedAddress,
      total,
    });
    alert('Funcionalidad de creación de orden será implementada próximamente');
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Crear Orden Manual</h2>
      
      <div className={styles.formGrid}>
        {/* 6.C.1. Selector de cliente */}
        <ClientSelector
          clients={[
            { id: '1', name: 'Cliente A', email: 'clientea@example.com' },
            { id: '2', name: 'Cliente B', email: 'clienteb@example.com' },
          ]}
          selectedClient={selectedClient}
          onSelectClient={setSelectedClient}
          onCreateNew={() => console.log('Create new client')}
        />

        {/* 6.C.2. Buscador de productos */}
        <ProductSearch
          products={sampleProducts}
          onAddProduct={handleAddProduct}
        />

        {/* 6.C.3. Carrito */}
        <OrderCart
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onUpdateDiscount={handleUpdateDiscount}
        />

        {/* 6.C.4. Descuentos */}
        <OrderDiscounts
          discountType={discountType}
          couponCode={couponCode}
          manualDiscount={manualDiscount}
          onApplyCoupon={(code) => {
            setDiscountType('coupon');
            setCouponCode(code);
          }}
          onApplyManualDiscount={(amount) => {
            setDiscountType('manual');
            setManualDiscount(amount);
          }}
          onRemoveDiscount={() => {
            setDiscountType(undefined);
            setCouponCode(undefined);
            setManualDiscount(undefined);
          }}
        />

        {/* 6.C.5. Método de pago */}
        <PaymentMethodSelector
          selectedMethod={selectedPaymentMethod}
          onSelectMethod={setSelectedPaymentMethod}
        />

        {/* 6.C.6. Dirección de envío */}
        <ShippingAddressSelector
          addresses={[
            {
              id: '1',
              street: 'Calle Principal 123',
              city: 'Ciudad',
              state: 'Estado',
              zipCode: '12345',
              country: 'México',
              isDefault: true,
            },
          ]}
          selectedAddress={selectedAddress}
          onSelectAddress={setSelectedAddress}
          onCreateNew={() => console.log('Create new address')}
        />

        {/* 6.C.7. Resumen */}
        <OrderSummary
          subtotal={subtotal}
          discounts={discounts}
          taxes={taxes}
          shipping={shipping}
          total={total}
          itemsCount={cartItems.length}
          onConfirm={handleConfirm}
          canConfirm={canConfirm}
        />
      </div>
    </div>
  );
};

// Export tabs configuration
export const ordenesTabs: Tab[] = [
  {
    id: 'listado',
    label: 'Tab 6.A — Listado de Órdenes',
    component: <ListadoOrdenes />,
  },
  {
    id: 'detalle',
    label: 'Tab 6.B — Detalle de Orden',
    component: <DetalleOrden />,
  },
  {
    id: 'crear',
    label: 'Tab 6.C — Crear Orden Manual',
    component: <CrearOrdenManual />,
  },
];

// Main Ordenes Component
const Ordenes: React.FC<{ activeTabId?: string }> = ({ activeTabId = 'listado' }) => {
  const activeTabComponent = ordenesTabs.find((tab) => tab.id === activeTabId)?.component;

  return (
    <div className={styles.ordenesContainer}>
      {activeTabComponent}
    </div>
  );
};

export default Ordenes;
export { Ordenes };
export type { Tab };

