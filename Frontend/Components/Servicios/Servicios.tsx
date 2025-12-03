"use client";

import React, { useState, useMemo } from 'react';
import TabControl, { Tab } from '../Layout/tabControl';
import SearchBar from './Widgets/SearchBar';
import Filters, { FilterValues } from './Widgets/Filters';
import ServicesTable, { Service } from './Widgets/ServicesTable';
import BasicInfo, { BasicInfoData } from './Widgets/BasicInfo';
import PriceAndDuration, { PriceAndDurationData } from './Widgets/PriceAndDuration';
import RelatedProducts, { RelatedProductsData, RelatedProduct } from './Widgets/RelatedProducts';
import Status, { StatusData } from './Widgets/Status';
import styles from './Servicios.module.css';

// Sample data - replace with actual API call
const sampleServices: Service[] = [
  {
    id: '1',
    name: 'Instalación de Software',
    description: 'Instalación y configuración de software en equipos',
    price: 50.00,
    duration: 60,
    status: 'active',
  },
  {
    id: '2',
    name: 'Mantenimiento Preventivo',
    description: 'Revisión y mantenimiento preventivo de equipos',
    price: 75.00,
    duration: 90,
    status: 'active',
  },
  {
    id: '3',
    name: 'Consultoría Técnica',
    description: 'Asesoramiento técnico especializado',
    price: 100.00,
    duration: 120,
    status: 'inactive',
  },
  {
    id: '4',
    name: 'Reparación de Hardware',
    description: 'Reparación y reemplazo de componentes',
    price: 150.00,
    duration: 180,
    status: 'active',
  },
  {
    id: '5',
    name: 'Capacitación',
    description: 'Capacitación en uso de sistemas y software',
    price: 80.00,
    duration: 120,
    status: 'active',
  },
];

// Sample products for related products widget
const sampleProducts: RelatedProduct[] = [
  { id: '1', name: 'Producto Ejemplo 1', sku: 'SKU-001' },
  { id: '2', name: 'Producto Ejemplo 2', sku: 'SKU-002' },
  { id: '3', name: 'Producto Ejemplo 3', sku: 'SKU-003' },
  { id: '4', name: 'Producto Ejemplo 4', sku: 'SKU-004' },
  { id: '5', name: 'Producto Ejemplo 5', sku: 'SKU-005' },
];

// Sub-components for each tab
const ListadoServicios = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterValues>({ status: 'all' });

  // Filter and search services
  const filteredServices = useMemo(() => {
    let result = [...sampleServices];

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (service) =>
          service.name.toLowerCase().includes(query) ||
          service.description.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (filters.minPrice !== undefined) {
      result = result.filter((service) => service.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      result = result.filter((service) => service.price <= filters.maxPrice!);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter((service) => service.status === filters.status);
    }

    return result;
  }, [searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: FilterValues) => {
    setFilters(newFilters);
  };

  const handleEdit = (service: Service) => {
    // TODO: Navigate to edit page or open edit modal
    console.log('Edit service:', service);
  };

  const handleDelete = (service: Service) => {
    // TODO: Implement delete functionality
    if (confirm(`¿Está seguro de eliminar el servicio "${service.name}"?`)) {
      console.log('Delete service:', service);
    }
  };

  const handleView = (service: Service) => {
    // TODO: Navigate to view page or open view modal
    console.log('View service:', service);
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Listado de Servicios</h2>
      
      {/* 3.A.1. Barra de búsqueda */}
      <SearchBar onSearch={handleSearch} />

      {/* 3.A.3. Filtros */}
      <Filters 
        onFilterChange={handleFilterChange}
      />

      {/* 3.A.2. Tabla de servicios */}
      <ServicesTable
        services={filteredServices}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />
    </div>
  );
};

const FichaServicio = () => {
  const [serviceData, setServiceData] = useState<{
    basicInfo: BasicInfoData;
    priceAndDuration: PriceAndDurationData;
    relatedProducts: RelatedProductsData;
    status: StatusData;
  }>({
    basicInfo: { name: '', description: '' },
    priceAndDuration: { price: 0, duration: 0, currency: 'EUR' },
    relatedProducts: { products: [] },
    status: { status: 'active' },
  });

  const handleSave = () => {
    // TODO: Implement save functionality
    console.log('Saving service:', serviceData);
    alert('Funcionalidad de guardado será implementada próximamente');
  };

  return (
    <div className={styles.tabContent}>
      <div className={styles.formHeader}>
        <h2 className={styles.tabTitle}>Ficha de Servicio (crear/editar)</h2>
        <button className={styles.saveButton} onClick={handleSave}>
          Guardar Servicio
        </button>
      </div>
      
      <div className={styles.formGrid}>
        {/* 3.B.1. Información básica */}
        <BasicInfo
          data={serviceData.basicInfo}
          onChange={(data) => setServiceData({ ...serviceData, basicInfo: data })}
        />
        
        {/* 3.B.2. Precio y duración */}
        <PriceAndDuration
          data={serviceData.priceAndDuration}
          onChange={(data) => setServiceData({ ...serviceData, priceAndDuration: data })}
        />
        
        {/* 3.B.3. Productos relacionados */}
        <RelatedProducts
          data={serviceData.relatedProducts}
          availableProducts={sampleProducts}
          onChange={(data) => setServiceData({ ...serviceData, relatedProducts: data })}
        />
        
        {/* 3.B.4. Estado */}
        <Status
          data={serviceData.status}
          onChange={(data) => setServiceData({ ...serviceData, status: data })}
        />
      </div>
    </div>
  );
};

// Export tabs configuration for use with Homepage
export const serviciosTabs: Tab[] = [
  {
    id: 'listado',
    label: 'Tab 3.A — Listado de Servicios',
    component: <ListadoServicios />,
  },
  {
    id: 'ficha',
    label: 'Tab 3.B — Ficha de Servicio',
    component: <FichaServicio />,
  },
];

// Main Servicios Component
const Servicios: React.FC<{ activeTabId?: string }> = ({ activeTabId = 'listado' }) => {
  const activeTabComponent = serviciosTabs.find(tab => tab.id === activeTabId)?.component;

  return (
    <div className={styles.serviciosContainer}>
      {activeTabComponent}
    </div>
  );
};

export default Servicios;
export { Servicios };
export type { Tab };

