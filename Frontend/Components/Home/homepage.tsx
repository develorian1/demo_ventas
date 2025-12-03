"use client";

import React, { useState, useEffect } from 'react';
import { Bell, User, Search, ShoppingCart, Package, FileText, Users, Menu } from 'lucide-react';
import Sidebar from '../Layout/sidebar';
import SalesSummary from './SalesSummary/SalesSummary';
import RevenueChart from './RevenueChart/RevenueChart';
import TopProducts from './TopProducts/TopProducts';
import PendingOrders from './PendingOrders/PendingOrders';
import ActionsAndAlerts from './ActionsAndAlerts/ActionsAndAlerts';
import TabControl, { Tab } from '../Layout/tabControl';
import styles from './homepage.module.css';

interface HomepageProps {
  menuTitle?: string;
  subtabs?: Tab[];
  defaultTab?: string;
  onTabChange?: (tabId: string) => void;
}

// Main Homepage Component
const Homepage: React.FC<HomepageProps> = ({
  menuTitle = 'Dashboard Principal',
  subtabs,
  defaultTab,
  onTabChange,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'day' | 'week' | 'month'>('day');
  const [selectedTabId, setSelectedTabId] = useState<string>(defaultTab || subtabs?.[0]?.id || '');
  // Initialize sidebar state safely for SSR - always start with false, update after mount
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Handle responsive sidebar state - only runs on client after mount
  useEffect(() => {
    const handleResize = () => {
      // On desktop, sidebar should always be visible
      if (window.innerWidth >= 769) {
        setSidebarOpen(true);
      } else {
        // On mobile, sidebar starts closed
        setSidebarOpen(false);
      }
    };

    // Set initial state after mount
    handleResize();

    // Listen for resize events
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen && window.innerWidth < 769) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  // Mock data - replace with real data later
  const salesData = {
    day: { amount: 12500, change: 12.5, period: 'Hoy' },
    week: { amount: 87500, change: -3.2, period: 'Esta semana' },
    month: { amount: 325000, change: 8.7, period: 'Este mes' }
  };

  const pendingOrders = [
    { id: '#ORD-001', customer: 'Cliente A', amount: 1250, items: 3, time: '2h' },
    { id: '#ORD-002', customer: 'Cliente B', amount: 890, items: 2, time: '5h' },
    { id: '#ORD-003', customer: 'Cliente C', amount: 2100, items: 5, time: '1d' },
    { id: '#ORD-004', customer: 'Cliente D', amount: 450, items: 1, time: '1d' },
  ];

  const lowInventoryAlerts = [
    { product: 'Producto Alpha', stock: 5, min: 20, category: 'Electrónicos' },
    { product: 'Producto Beta', stock: 12, min: 30, category: 'Hogar' },
    { product: 'Producto Gamma', stock: 8, min: 25, category: 'Ropa' },
  ];

  const topProducts = [
    { name: 'Producto Premium X', sales: 245, revenue: 12250, change: 15.3 },
    { name: 'Producto Estándar Y', sales: 189, revenue: 9450, change: -2.1 },
    { name: 'Producto Básico Z', sales: 156, revenue: 4680, change: 8.7 },
    { name: 'Producto Deluxe A', sales: 134, revenue: 13400, change: 22.4 },
    { name: 'Producto Regular B', sales: 98, revenue: 2940, change: -5.2 },
  ];

  const quickActions = [
    { icon: <ShoppingCart size={20} />, label: 'Nueva Venta', color: 'primary' },
    { icon: <Package size={20} />, label: 'Gestionar Inventario', color: 'secondary' },
    { icon: <FileText size={20} />, label: 'Ver Reportes', color: 'info' },
    { icon: <Users size={20} />, label: 'Clientes', color: 'success' },
  ];

  const currentSales = salesData[selectedPeriod];

  // Handle tab change
  const handleTabChange = (tabId: string) => {
    setSelectedTabId(tabId);
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  // Get the active tab component if subtabs are configured
  const activeTabComponent = subtabs?.find(tab => tab.id === selectedTabId)?.component;

  return (
    <div 
      className="f-h-d-2e4f2e8a9fc2 relative flex h-screen w-screen overflow-hidden font-sans"
      style={{ backgroundColor: 'var(--bg-body)', color: 'var(--text-primary)' }}
      data-layer="FHD"
    >
      <div className="rectangle-2e4f59d1ca33 flex w-full h-full">
        {/* Sidebar */}
        <Sidebar 
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Right Column Wrapper (Header + Main Content) */}
        <div className="flex flex-1 flex-col min-w-0" style={{ backgroundColor: 'var(--bg-surface)' }}>
          {/* Header */}
          <header 
            className="header-2e51ba45f83b flex shrink-0 items-center justify-between border-b"
            style={{ 
              backgroundColor: 'var(--bg-header)',
              height: 'var(--header-height)',
              borderColor: 'var(--border-color)',
              paddingLeft: 'var(--spacing-6)',
              paddingRight: 'var(--spacing-6)',
              boxShadow: 'var(--shadow-sm)',
              zIndex: 'var(--z-fixed)'
            }}
            data-layer="Header"
          >
            {/* Header Left: Burger Menu + Breadcrumbs or Title */}
            <div className="flex items-center gap-4">
              {/* Burger Menu Button (Mobile Only) */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded transition-colors"
                style={{
                  color: 'var(--text-secondary)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>
              {subtabs && subtabs.length > 0 ? (
                <TabControl
                  tabs={subtabs}
                  defaultTab={selectedTabId}
                  onTabChange={handleTabChange}
                  menuTitle={menuTitle}
                />
              ) : (
                <span className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>{menuTitle}</span>
              )}
            </div>

            {/* Header Right: Actions */}
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center rounded border border-transparent transition-colors" style={{ 
                backgroundColor: 'var(--input-bg)', 
                color: 'var(--text-muted)',
                height: '2.25rem',
                paddingLeft: 'var(--spacing-3)',
                paddingRight: 'var(--spacing-3)',
                width: '16rem'
              }}>
                <Search size={16} className="mr-2" />
                <span className="text-sm">Search...</span>
              </div>
              <button className="rounded-full transition-colors" style={{ 
                padding: 'var(--spacing-2)',
                color: 'var(--text-secondary)'
              }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-hover)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                <Bell size={20} />
              </button>
              <div className="rounded-full border flex items-center justify-center" style={{ 
                height: '2rem',
                width: '2rem',
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--bg-secondary)'
              }}>
                <User size={16} style={{ color: 'var(--text-secondary)' }} />
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main 
            className="main-conten-2e5049a17202 flex-1 overflow-y-auto p-8 relative"
            style={{ backgroundColor: 'var(--bg-body)' }}
            data-layer="mainContent"
          >
            {subtabs && subtabs.length > 0 && activeTabComponent ? (
              // Render tab content when subtabs are configured
              <div className={styles.dashboardContainer}>
                {activeTabComponent}
              </div>
            ) : (
              // Default dashboard content
              <div className={styles.dashboardContainer}>
                {/* Sales Summary Cards */}
                <SalesSummary
                  salesAmount={currentSales.amount}
                  salesChange={currentSales.change}
                  salesPeriod={currentSales.period}
                  pendingOrdersCount={pendingOrders.length}
                  inventoryAlertsCount={lowInventoryAlerts.length}
                />

                {/* Main Content Grid */}
                <div className={styles.mainGrid}>
                  {/* Row 1: Two columns */}
                  <div className={styles.row1}>
                    <PendingOrders orders={pendingOrders} />
                    <ActionsAndAlerts actions={quickActions} alerts={lowInventoryAlerts} />
                  </div>

                  {/* Row 2: Two columns */}
                  <div className={styles.row2}>
                    <TopProducts products={topProducts} />
                  </div>

                  {/* Row 3: Full width */}
                  <div className={styles.row3}>
                    <RevenueChart selectedPeriod={selectedPeriod} />
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
