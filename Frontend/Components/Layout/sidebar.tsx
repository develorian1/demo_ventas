"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Box, 
  Home,
  Package, 
  Warehouse, 
  Users, 
  ShoppingCart, 
  Settings,
  MessageCircle,
  X
} from 'lucide-react';
import styles from './sidebar.module.css';

// Sub-component for Sidebar Items
const SidebarItem = ({ icon, label, active = false, onClick, href, openInNewTab = false }: { 
  icon: React.ReactNode, 
  label: string, 
  active?: boolean,
  onClick?: () => void,
  href?: string,
  openInNewTab?: boolean
}) => {
  const itemClassName = `${styles.sidebarItem} ${active ? styles.sidebarItemActive : ''}`;

  if (href) {
    return (
      <Link 
        href={href} 
        onClick={onClick} 
        className={itemClassName}
        target={openInNewTab ? '_blank' : undefined}
        rel={openInNewTab ? 'noopener noreferrer' : undefined}
      >
        {icon}
        {label}
      </Link>
    );
  }

  return (
    <button 
      onClick={onClick} 
      className={itemClassName}
    >
      {icon}
      {label}
    </button>
  );
};

// Sidebar menu items configuration
export interface SidebarMenuItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  href?: string;
  openInNewTab?: boolean;
}

interface SidebarProps {
  menuItems?: SidebarMenuItem[];
  logoText?: string;
  version?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

// Main Sidebar Component
const Sidebar: React.FC<SidebarProps> = ({ 
  menuItems,
  logoText = 'APP WIREFRAME',
  version = 'v1.0.0 Wireframe',
  isOpen = true,
  onClose
}) => {
  const pathname = usePathname();
  
  // Default menu items if none provided
  const defaultMenuItems: SidebarMenuItem[] = [
    { icon: <Home size={18} />, label: 'Inicio', href: '/home' },
    { icon: <Package size={18} />, label: 'Productos', href: '/productos' },
    { icon: <Warehouse size={18} />, label: 'Inventario', href: '/inventario' },
    { icon: <Users size={18} />, label: 'Clientes', href: '/clientes' },
    { icon: <ShoppingCart size={18} />, label: 'Órdenes', href: '/ordenes' },
    { icon: <MessageCircle size={18} />, label: 'Chat', href: '/chat', openInNewTab: true },
    { icon: <Settings size={18} />, label: 'Configuración' },
  ];

  const items = menuItems || defaultMenuItems.map(item => ({
    ...item,
    active: item.href ? pathname === item.href : item.active
  }));

  // Close sidebar when clicking on a link (mobile)
  const handleItemClick = (itemOnClick?: () => void) => {
    if (onClose) {
      onClose();
    }
    if (itemOnClick) {
      itemOnClick();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && onClose && (
        <div 
          className={styles.overlay}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside 
        className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : styles.sidebarClosed} flex w-50 shrink-0 flex-col border-r`}
        data-layer="Sidebar"
      >
      {/* Logo */}
      <div 
        className={`${styles.logoContainer} flex h-16 shrink-0 items-center justify-between border-b px-6`}
        data-layer="softwareLogo"
      >
        <div className="flex items-center gap-3">
          <div className={`${styles.logoIcon} flex h-8 w-8 items-center justify-center rounded`}>
            <Box size={20} />
          </div>
          <span className={`${styles.logoText} text-sm font-bold uppercase tracking-wider`}>{logoText}</span>
        </div>
        {/* Close button for mobile */}
        {onClose && (
          <button
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Sidebar Content (Navigation) */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {items.map((item, index) => (
          <SidebarItem
            key={index}
            icon={item.icon}
            label={item.label}
            active={item.active}
            onClick={() => handleItemClick(item.onClick)}
            href={item.href}
            openInNewTab={item.openInNewTab}
          />
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className={`${styles.footer} shrink-0 p-4 border-t text-xs text-center`}>
        {version}
      </div>
    </aside>
    </>
  );
};

export default Sidebar;

