"use client";

import React, { useState, useMemo } from 'react';
import TabControl, { Tab } from '../Layout/tabControl';
import CustomerSearchBar from './Widgets/CustomerSearchBar';
import CustomerFilters, { CustomerFilterValues } from './Widgets/CustomerFilters';
import CustomersTable, { Customer } from './Widgets/CustomersTable';
import SegmentIndicators from './Widgets/SegmentIndicators';
import GeneralData, { GeneralDataData } from './Widgets/GeneralData';
import Addresses, { AddressesData, Address } from './Widgets/Addresses';
import TaxData, { TaxDataData } from './Widgets/TaxData';
import PurchaseHistory, { PurchaseHistoryData, Order } from './Widgets/PurchaseHistory';
import InternalNotes, { InternalNotesData } from './Widgets/InternalNotes';
import Credit, { CreditData } from './Widgets/Credit';
import Wishlist, { WishlistData } from './Widgets/Wishlist';
import GroupList, { CustomerGroup } from './Widgets/GroupList';
import GroupForm, { GroupFormData } from './Widgets/GroupForm';
import PriceRules, { PriceRulesData } from './Widgets/PriceRules';
import GroupMembers, { GroupMembersData } from './Widgets/GroupMembers';
import Pagination from '../Productos/Widgets/Pagination';
import styles from './Clientes.module.css';

// Sample data - replace with actual API call
const sampleCustomers: Customer[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan.perez@example.com',
    phone: '+34 600 123 456',
    segment: 'recurrente',
    group: 'Mayorista',
    status: 'active',
  },
  {
    id: '2',
    name: 'María García',
    email: 'maria.garcia@example.com',
    phone: '+34 600 234 567',
    segment: 'nuevo',
    group: 'Minorista',
    status: 'active',
  },
  {
    id: '3',
    name: 'Carlos López',
    email: 'carlos.lopez@example.com',
    phone: '+34 600 345 678',
    segment: 'inactivo',
    group: 'VIP',
    status: 'inactive',
  },
  {
    id: '4',
    name: 'Ana Martínez',
    email: 'ana.martinez@example.com',
    phone: '+34 600 456 789',
    segment: 'recurrente',
    group: 'Mayorista',
    status: 'active',
  },
];

const sampleGroups = ['Mayorista', 'Minorista', 'VIP'];

// Sub-components for each tab
const ListadoClientes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<CustomerFilterValues>({ 
    segment: 'all',
    status: 'all',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filter and search customers
  const filteredCustomers = useMemo(() => {
    let result = [...sampleCustomers];

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (customer) =>
          customer.name.toLowerCase().includes(query) ||
          customer.email.toLowerCase().includes(query) ||
          customer.phone.includes(query)
      );
    }

    // Apply filters
    if (filters.segment && filters.segment !== 'all') {
      result = result.filter((customer) => customer.segment === filters.segment);
    }

    if (filters.group) {
      result = result.filter((customer) => customer.group === filters.group);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter((customer) => customer.status === filters.status);
    }

    return result;
  }, [searchQuery, filters]);

  // Calculate segment counts
  const segmentCounts = useMemo(() => {
    return {
      nuevo: filteredCustomers.filter(c => c.segment === 'nuevo').length,
      recurrente: filteredCustomers.filter(c => c.segment === 'recurrente').length,
      inactivo: filteredCustomers.filter(c => c.segment === 'inactivo').length,
    };
  }, [filteredCustomers]);

  // Paginate customers
  const paginatedCustomers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredCustomers.slice(startIndex, endIndex);
  }, [filteredCustomers, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: CustomerFilterValues) => {
    setFilters(newFilters);
  };

  const handleEdit = (customer: Customer) => {
    // TODO: Navigate to edit page or open edit modal
    console.log('Edit customer:', customer);
  };

  const handleDelete = (customer: Customer) => {
    // TODO: Implement delete functionality
    if (confirm(`¿Está seguro de eliminar el cliente "${customer.name}"?`)) {
      console.log('Delete customer:', customer);
    }
  };

  const handleView = (customer: Customer) => {
    // TODO: Navigate to view page or open view modal
    console.log('View customer:', customer);
  };

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Listado de Clientes</h2>
      
      {/* 5.A.4. Indicadores de segmento */}
      <SegmentIndicators
        nuevo={segmentCounts.nuevo}
        recurrente={segmentCounts.recurrente}
        inactivo={segmentCounts.inactivo}
      />

      {/* 5.A.1. Barra de búsqueda */}
      <CustomerSearchBar onSearch={handleSearch} />

      {/* 5.A.2. Filtros */}
      <CustomerFilters 
        onFilterChange={handleFilterChange} 
        groups={sampleGroups}
      />

      {/* 5.A.3. Tabla de clientes */}
      <CustomersTable
        customers={paginatedCustomers}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      {/* Paginación */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredCustomers.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={setItemsPerPage}
      />
    </div>
  );
};

const FichaCliente = () => {
  const [customerData, setCustomerData] = useState<{
    generalData: GeneralDataData;
    addresses: AddressesData;
    taxData: TaxDataData;
    purchaseHistory: PurchaseHistoryData;
    internalNotes: InternalNotesData;
    credit: CreditData;
    wishlist: WishlistData;
  }>({
    generalData: { name: '', email: '', phone: '' },
    addresses: { addresses: [] },
    taxData: { rfc: '', businessName: '' },
    purchaseHistory: { orders: [] },
    internalNotes: { notes: [] },
    credit: { availableBalance: 0, creditLimit: 0, usedCredit: 0 },
    wishlist: { items: [] },
  });

  const handleSave = () => {
    // TODO: Implement save functionality
    console.log('Saving customer:', customerData);
    alert('Funcionalidad de guardado será implementada próximamente');
  };

  const handleViewOrder = (order: Order) => {
    // TODO: Navigate to order details
    console.log('View order:', order);
  };

  return (
    <div className={styles.tabContent}>
      <div className={styles.formHeader}>
        <h2 className={styles.tabTitle}>Ficha de Cliente (crear/editar)</h2>
        <button className={styles.saveButton} onClick={handleSave}>
          Guardar Cliente
        </button>
      </div>
      
      <div className={styles.formGrid}>
        {/* 5.B.1. Datos generales */}
        <GeneralData
          data={customerData.generalData}
          onChange={(data) => setCustomerData({ ...customerData, generalData: data })}
        />
        
        {/* 5.B.2. Direcciones */}
        <Addresses
          data={customerData.addresses}
          onChange={(data) => setCustomerData({ ...customerData, addresses: data })}
        />
        
        {/* 5.B.3. Datos fiscales */}
        <TaxData
          data={customerData.taxData}
          onChange={(data) => setCustomerData({ ...customerData, taxData: data })}
        />
        
        {/* 5.B.4. Historial de compras */}
        <PurchaseHistory
          data={customerData.purchaseHistory}
          onViewOrder={handleViewOrder}
        />
        
        {/* 5.B.5. Notas internas */}
        <InternalNotes
          data={customerData.internalNotes}
          onChange={(data) => setCustomerData({ ...customerData, internalNotes: data })}
        />
        
        {/* 5.B.6. Crédito */}
        <Credit
          data={customerData.credit}
          onChange={(data) => setCustomerData({ ...customerData, credit: data })}
        />
        
        {/* 5.B.7. Lista de deseos */}
        <Wishlist
          data={customerData.wishlist}
          onRemoveItem={(itemId) => {
            setCustomerData({
              ...customerData,
              wishlist: {
                items: customerData.wishlist.items.filter(item => item.id !== itemId),
              },
            });
          }}
        />
      </div>
    </div>
  );
};

const GruposClientes = () => {
  const [groups, setGroups] = useState<CustomerGroup[]>([
    { id: '1', name: 'Mayorista', description: 'Clientes mayoristas', memberCount: 15, discount: 20 },
    { id: '2', name: 'Minorista', description: 'Clientes minoristas', memberCount: 45, discount: 10 },
    { id: '3', name: 'VIP', description: 'Clientes VIP', memberCount: 8, discount: 30 },
  ]);
  const [selectedGroup, setSelectedGroup] = useState<CustomerGroup | null>(null);
  const [editingGroup, setEditingGroup] = useState<GroupFormData | null>(null);
  const [priceRules, setPriceRules] = useState<PriceRulesData>({ rules: [] });
  const [groupMembers, setGroupMembers] = useState<GroupMembersData>({
    members: [],
    availableCustomers: sampleCustomers.map(c => ({ id: c.id, name: c.name, email: c.email })),
  });

  const handleGroupSelect = (group: CustomerGroup) => {
    setSelectedGroup(group);
    setEditingGroup({
      id: group.id,
      name: group.name,
      description: group.description || '',
      discount: group.discount,
    });
    // TODO: Load price rules and members for selected group
  };

  const handleGroupAdd = () => {
    setEditingGroup({
      name: '',
      description: '',
      discount: 0,
    });
    setSelectedGroup(null);
  };

  const handleGroupEdit = (group: CustomerGroup) => {
    setEditingGroup({
      id: group.id,
      name: group.name,
      description: group.description || '',
      discount: group.discount,
    });
    setSelectedGroup(group);
  };

  const handleGroupSave = (data: GroupFormData) => {
    if (data.id) {
      // Update existing group
      setGroups(prev => prev.map(g =>
        g.id === data.id
          ? { ...g, name: data.name, description: data.description, discount: data.discount || 0 }
          : g
      ));
    } else {
      // Add new group
      const newGroup: CustomerGroup = {
        id: `group-${Date.now()}`,
        name: data.name,
        description: data.description,
        memberCount: 0,
        discount: data.discount,
      };
      setGroups(prev => [...prev, newGroup]);
    }
    setEditingGroup(null);
    setSelectedGroup(null);
  };

  const handleGroupDelete = (group: CustomerGroup) => {
    if (confirm(`¿Está seguro de eliminar el grupo "${group.name}"?`)) {
      setGroups(prev => prev.filter(g => g.id !== group.id));
      if (selectedGroup?.id === group.id) {
        setSelectedGroup(null);
        setEditingGroup(null);
      }
    }
  };

  const sampleCategories = ['Electrónica', 'Ropa', 'Hogar'];

  return (
    <div className={styles.tabContent}>
      <h2 className={styles.tabTitle}>Grupos de Clientes</h2>
      <div className={styles.formGrid}>
        {/* 5.C.1. Lista de grupos */}
        <GroupList
          groups={groups}
          selectedGroupId={selectedGroup?.id}
          onSelect={handleGroupSelect}
          onEdit={handleGroupEdit}
          onDelete={handleGroupDelete}
        />
        
        {/* 5.C.2. Formulario de grupo */}
        <GroupForm
          data={editingGroup}
          onChange={(data) => setEditingGroup(data)}
          onSave={handleGroupSave}
          onCancel={() => {
            setEditingGroup(null);
            setSelectedGroup(null);
          }}
        />
        
        {/* 5.C.3. Reglas de precio */}
        <PriceRules
          data={priceRules}
          onChange={(data) => setPriceRules(data)}
          categories={sampleCategories}
        />
        
        {/* 5.C.4. Miembros del grupo */}
        <GroupMembers
          data={groupMembers}
          onChange={(data) => setGroupMembers(data)}
        />
      </div>
    </div>
  );
};

// Export tabs configuration for use with Homepage
export const clientesTabs: Tab[] = [
  {
    id: 'listado',
    label: 'Tab 5.A — Listado de Clientes',
    component: <ListadoClientes />,
  },
  {
    id: 'ficha',
    label: 'Tab 5.B — Ficha de Cliente',
    component: <FichaCliente />,
  },
  {
    id: 'grupos',
    label: 'Tab 5.C — Grupos de Clientes',
    component: <GruposClientes />,
  },
];

// Main Clientes Component
const Clientes: React.FC<{ activeTabId?: string }> = ({ activeTabId = 'listado' }) => {
  const activeTabComponent = clientesTabs.find(tab => tab.id === activeTabId)?.component;

  return (
    <div className={styles.clientesContainer}>
      {activeTabComponent}
    </div>
  );
};

export default Clientes;
export { Clientes };
export type { Tab };

