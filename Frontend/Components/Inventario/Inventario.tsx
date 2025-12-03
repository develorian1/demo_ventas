"use client";

import React, { useState, useMemo } from 'react';
import TabControl, { Tab } from '../Layout/tabControl';
import StockFilters, { StockFilterValues } from './Widgets/StockFilters';
import StockTable, { StockItem } from './Widgets/StockTable';
import AlertIndicators, { LowStockAlert } from './Widgets/AlertIndicators';
import WarehouseSelector, { Warehouse } from './Widgets/WarehouseSelector';
import MovementHistory, { Movement } from './Widgets/MovementHistory';
import MovementFilters, { MovementFilterValues } from './Widgets/MovementFilters';
import EntryForm, { EntryFormData } from './Widgets/EntryForm';
import ExitForm, { ExitFormData } from './Widgets/ExitForm';
import ManualAdjustment, { AdjustmentFormData } from './Widgets/ManualAdjustment';
import WarehouseList, { WarehouseItem } from './Widgets/WarehouseList';
import WarehouseForm, { WarehouseFormData } from './Widgets/WarehouseForm';
import Transfers, { TransferFormData } from './Widgets/Transfers';
import styles from './Inventario.module.css';

// Sample data - replace with actual API calls
const sampleProducts = [
  { id: '1', name: 'Producto Alpha', sku: 'SKU-001' },
  { id: '2', name: 'Producto Beta', sku: 'SKU-002' },
  { id: '3', name: 'Producto Gamma', sku: 'SKU-003' },
];

const sampleWarehouses: Warehouse[] = [
  { id: '1', name: 'Almacén Central', location: 'Pasillo A', address: 'Calle Principal 123' },
  { id: '2', name: 'Almacén Norte', location: 'Pasillo B', address: 'Avenida Norte 456' },
  { id: '3', name: 'Almacén Sur', location: 'Pasillo C', address: 'Calle Sur 789' },
];

const sampleStockItems: StockItem[] = [
  {
    id: '1',
    productId: '1',
    productName: 'Producto Alpha',
    sku: 'SKU-001',
    warehouseId: '1',
    warehouseName: 'Almacén Central',
    quantity: 150,
    minQuantity: 50,
    maxQuantity: 500,
    unit: 'unidad',
    location: 'A-1-3',
  },
  {
    id: '2',
    productId: '2',
    productName: 'Producto Beta',
    sku: 'SKU-002',
    warehouseId: '1',
    warehouseName: 'Almacén Central',
    quantity: 5,
    minQuantity: 20,
    maxQuantity: 200,
    unit: 'unidad',
    location: 'A-2-1',
  },
  {
    id: '3',
    productId: '3',
    productName: 'Producto Gamma',
    sku: 'SKU-003',
    warehouseId: '2',
    warehouseName: 'Almacén Norte',
    quantity: 0,
    minQuantity: 10,
    maxQuantity: 100,
    unit: 'unidad',
  },
];

const sampleMovements: Movement[] = [
  {
    id: '1',
    type: 'entry',
    productId: '1',
    productName: 'Producto Alpha',
    sku: 'SKU-001',
    warehouseId: '1',
    warehouseName: 'Almacén Central',
    quantity: 50,
    unit: 'unidad',
    date: new Date().toISOString(),
    userName: 'Usuario 1',
    reference: 'ORD-001',
  },
  {
    id: '2',
    type: 'exit',
    productId: '2',
    productName: 'Producto Beta',
    sku: 'SKU-002',
    warehouseId: '1',
    warehouseName: 'Almacén Central',
    quantity: 10,
    unit: 'unidad',
    date: new Date(Date.now() - 86400000).toISOString(),
    userName: 'Usuario 2',
    reference: 'VENT-001',
  },
];

const sampleWarehouseItems: WarehouseItem[] = [
  {
    id: '1',
    name: 'Almacén Central',
    location: 'Pasillo A',
    address: 'Calle Principal 123, Ciudad',
    phone: '+1234567890',
    email: 'central@example.com',
    manager: 'Juan Pérez',
    productCount: 25,
    status: 'active',
  },
  {
    id: '2',
    name: 'Almacén Norte',
    location: 'Pasillo B',
    address: 'Avenida Norte 456, Ciudad',
    phone: '+1234567891',
    email: 'norte@example.com',
    manager: 'María García',
    productCount: 18,
    status: 'active',
  },
];

// Tab 4.A — Stock Actual
const StockActual = () => {
  const [filters, setFilters] = useState<StockFilterValues>({ status: 'all' });
  const [selectedWarehouse, setSelectedWarehouse] = useState<string | undefined>();

  const filteredStock = useMemo(() => {
    let result = [...sampleStockItems];

    if (filters.product) {
      result = result.filter((item) => item.productId === filters.product);
    }

    if (filters.warehouse || selectedWarehouse) {
      const warehouseId = filters.warehouse || selectedWarehouse;
      result = result.filter((item) => item.warehouseId === warehouseId);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter((item) => {
        if (filters.status === 'out_of_stock') return item.quantity === 0;
        if (filters.status === 'low_stock') return item.quantity > 0 && item.quantity <= item.minQuantity;
        if (filters.status === 'in_stock') return item.quantity > item.minQuantity;
        return true;
      });
    }

    return result;
  }, [filters, selectedWarehouse]);

  const lowStockAlerts = useMemo(() => {
    return filteredStock
      .filter((item) => item.quantity <= item.minQuantity)
      .map((item): LowStockAlert => ({
        id: item.id,
        productId: item.productId,
        productName: item.productName,
        sku: item.sku,
        warehouseName: item.warehouseName,
        currentStock: item.quantity,
        minStock: item.minQuantity,
        unit: item.unit,
      }));
  }, [filteredStock]);

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Stock Actual</h2>

      {/* 4.A.4. Selector de almacén */}
      <WarehouseSelector
        warehouses={sampleWarehouses}
        selectedWarehouseId={selectedWarehouse}
        onWarehouseChange={setSelectedWarehouse}
      />

      {/* 4.A.1. Filtros */}
      <StockFilters
        onFilterChange={setFilters}
        products={sampleProducts}
        warehouses={sampleWarehouses}
      />

      {/* 4.A.3. Indicadores de alerta */}
      {lowStockAlerts.length > 0 && (
        <AlertIndicators
          alerts={lowStockAlerts}
          onViewProduct={(alert) => {
            console.log('View product:', alert);
          }}
        />
      )}

      {/* 4.A.2. Tabla de stock */}
      <StockTable
        stockItems={filteredStock}
        onView={(item) => {
          console.log('View stock item:', item);
        }}
      />
    </div>
  );
};

// Tab 4.B — Movimientos
const Movimientos = () => {
  const [movementFilters, setMovementFilters] = useState<MovementFilterValues>({ type: 'all' });
  const [movements, setMovements] = useState<Movement[]>(sampleMovements);

  const filteredMovements = useMemo(() => {
    let result = [...movements];

    if (movementFilters.type && movementFilters.type !== 'all') {
      result = result.filter((m) => m.type === movementFilters.type);
    }

    if (movementFilters.productId) {
      result = result.filter((m) => m.productId === movementFilters.productId);
    }

    if (movementFilters.warehouseId) {
      result = result.filter((m) => m.warehouseId === movementFilters.warehouseId);
    }

    if (movementFilters.startDate) {
      result = result.filter((m) => new Date(m.date) >= new Date(movementFilters.startDate!));
    }

    if (movementFilters.endDate) {
      result = result.filter((m) => new Date(m.date) <= new Date(movementFilters.endDate!));
    }

    return result;
  }, [movements, movementFilters]);

  const handleEntrySubmit = (data: EntryFormData) => {
    const newMovement: Movement = {
      id: `mov-${Date.now()}`,
      type: 'entry',
      productId: data.productId,
      productName: sampleProducts.find((p) => p.id === data.productId)?.name || '',
      sku: sampleProducts.find((p) => p.id === data.productId)?.sku || '',
      warehouseId: data.warehouseId,
      warehouseName: sampleWarehouses.find((w) => w.id === data.warehouseId)?.name || '',
      quantity: data.quantity,
      unit: data.unit,
      date: data.date,
      reference: data.reference,
    };
    setMovements([newMovement, ...movements]);
    alert('Entrada registrada exitosamente');
  };

  const handleExitSubmit = (data: ExitFormData) => {
    const newMovement: Movement = {
      id: `mov-${Date.now()}`,
      type: 'exit',
      productId: data.productId,
      productName: sampleProducts.find((p) => p.id === data.productId)?.name || '',
      sku: sampleProducts.find((p) => p.id === data.productId)?.sku || '',
      warehouseId: data.warehouseId,
      warehouseName: sampleWarehouses.find((w) => w.id === data.warehouseId)?.name || '',
      quantity: data.quantity,
      unit: data.unit,
      date: data.date,
      reason: data.reason,
      reference: data.reference,
    };
    setMovements([newMovement, ...movements]);
    alert('Salida registrada exitosamente');
  };

  const handleAdjustmentSubmit = (data: AdjustmentFormData) => {
    const newMovement: Movement = {
      id: `mov-${Date.now()}`,
      type: 'adjustment',
      productId: data.productId,
      productName: sampleProducts.find((p) => p.id === data.productId)?.name || '',
      sku: sampleProducts.find((p) => p.id === data.productId)?.sku || '',
      warehouseId: data.warehouseId,
      warehouseName: sampleWarehouses.find((w) => w.id === data.warehouseId)?.name || '',
      quantity: data.newQuantity - data.currentQuantity,
      unit: data.unit,
      date: data.date,
      reason: data.reason,
    };
    setMovements([newMovement, ...movements]);
    alert('Ajuste aplicado exitosamente');
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Movimientos de Inventario</h2>

      {/* 4.B.2. Filtros de movimiento */}
      <MovementFilters
        onFilterChange={setMovementFilters}
        products={sampleProducts}
        warehouses={sampleWarehouses}
      />

      {/* 4.B.3. Registrar entrada */}
      <EntryForm
        products={sampleProducts}
        warehouses={sampleWarehouses}
        onSubmit={handleEntrySubmit}
      />

      {/* 4.B.4. Registrar salida */}
      <ExitForm
        products={sampleProducts}
        warehouses={sampleWarehouses}
        onSubmit={handleExitSubmit}
      />

      {/* 4.B.5. Ajuste manual */}
      <ManualAdjustment
        products={sampleProducts}
        warehouses={sampleWarehouses}
        onSubmit={handleAdjustmentSubmit}
        onProductSelect={async (productId, warehouseId) => {
          const item = sampleStockItems.find(
            (s) => s.productId === productId && s.warehouseId === warehouseId
          );
          return item?.quantity ?? null;
        }}
      />

      {/* 4.B.1. Historial de movimientos */}
      <MovementHistory
        movements={filteredMovements}
        onView={(movement) => {
          console.log('View movement:', movement);
        }}
      />
    </div>
  );
};

// Tab 4.C — Almacenes
const Almacenes = () => {
  const [warehouses, setWarehouses] = useState<WarehouseItem[]>(sampleWarehouseItems);
  const [editingWarehouse, setEditingWarehouse] = useState<WarehouseFormData | null>(null);

  const handleSaveWarehouse = (data: WarehouseFormData) => {
    if (data.id) {
      setWarehouses((prev) =>
        prev.map((w) =>
          w.id === data.id
            ? {
                ...w,
                name: data.name,
                location: data.location,
                address: data.address,
                city: data.city,
                state: data.state,
                zipCode: data.zipCode,
                country: data.country,
                phone: data.phone,
                email: data.email,
                manager: data.manager,
                status: data.status,
              }
            : w
        )
      );
    } else {
      const newWarehouse: WarehouseItem = {
        id: `wh-${Date.now()}`,
        name: data.name,
        location: data.location,
        address: data.address,
        phone: data.phone,
        email: data.email,
        manager: data.manager,
        productCount: 0,
        status: data.status,
      };
      setWarehouses([...warehouses, newWarehouse]);
    }
    setEditingWarehouse(null);
    alert('Almacén guardado exitosamente');
  };

  const handleDeleteWarehouse = (warehouse: WarehouseItem) => {
    if (confirm(`¿Está seguro de eliminar el almacén "${warehouse.name}"?`)) {
      setWarehouses((prev) => prev.filter((w) => w.id !== warehouse.id));
    }
  };

  const handleTransferSubmit = (data: TransferFormData) => {
    const newMovement: Movement = {
      id: `mov-${Date.now()}`,
      type: 'transfer',
      productId: data.productId,
      productName: sampleProducts.find((p) => p.id === data.productId)?.name || '',
      sku: sampleProducts.find((p) => p.id === data.productId)?.sku || '',
      warehouseId: data.fromWarehouseId,
      warehouseName: sampleWarehouses.find((w) => w.id === data.fromWarehouseId)?.name || '',
      quantity: data.quantity,
      unit: data.unit,
      date: data.date,
      reason: data.reason,
    };
    alert('Transferencia realizada exitosamente');
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Gestión de Almacenes</h2>

      {/* 4.C.2. Formulario de almacén */}
      <WarehouseForm
        warehouse={editingWarehouse}
        onSave={handleSaveWarehouse}
        onCancel={() => setEditingWarehouse(null)}
      />

      {/* 4.C.1. Lista de almacenes */}
      <WarehouseList
        warehouses={warehouses}
        onEdit={(warehouse) => {
          setEditingWarehouse({
            id: warehouse.id,
            name: warehouse.name,
            location: warehouse.location,
            address: warehouse.address,
            phone: warehouse.phone,
            email: warehouse.email,
            manager: warehouse.manager,
            status: warehouse.status,
          });
        }}
        onDelete={handleDeleteWarehouse}
        onView={(warehouse) => {
          console.log('View warehouse:', warehouse);
        }}
      />

      {/* 4.C.3. Transferencias */}
      <Transfers
        products={sampleProducts}
        warehouses={sampleWarehouses}
        onSubmit={handleTransferSubmit}
        onCheckStock={async (productId, warehouseId) => {
          const item = sampleStockItems.find(
            (s) => s.productId === productId && s.warehouseId === warehouseId
          );
          return item?.quantity ?? null;
        }}
      />
    </div>
  );
};

// Export tabs configuration
export const inventarioTabs: Tab[] = [
  {
    id: 'stock-actual',
    label: 'Tab 4.A — Stock Actual',
    component: <StockActual />,
  },
  {
    id: 'movimientos',
    label: 'Tab 4.B — Movimientos',
    component: <Movimientos />,
  },
  {
    id: 'almacenes',
    label: 'Tab 4.C — Almacenes',
    component: <Almacenes />,
  },
];

// Main Inventario Component
const Inventario: React.FC<{ activeTabId?: string }> = ({ activeTabId = 'stock-actual' }) => {
  const activeTabComponent = inventarioTabs.find((tab) => tab.id === activeTabId)?.component;

  return <div className={styles.inventarioContainer}>{activeTabComponent}</div>;
};

export default Inventario;
export { Inventario };

