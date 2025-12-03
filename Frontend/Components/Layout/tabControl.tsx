"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './tabControl.module.css';

export interface Tab {
  id: string;
  label: string;
  component?: React.ReactNode;
}

interface TabControlProps {
  tabs: Tab[];
  defaultTab?: string;
  onTabChange?: (tabId: string) => void;
  menuTitle: string;
}

const TabControl: React.FC<TabControlProps> = ({
  tabs,
  defaultTab,
  onTabChange,
  menuTitle,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTabId, setSelectedTabId] = useState(defaultTab || tabs[0]?.id || '');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const selectedTab = tabs.find(tab => tab.id === selectedTabId) || tabs[0];

  const handleTabSelect = (tabId: string) => {
    setSelectedTabId(tabId);
    setIsOpen(false);
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  return (
    <div className={styles.tabControlContainer}>
      <div className={styles.menuTitle}>{menuTitle}</div>
      <div className={styles.dropdownWrapper} ref={dropdownRef}>
        <button
          className={`${styles.dropdownButton} ${isOpen ? styles.dropdownButtonOpen : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          type="button"
        >
          <span className={styles.selectedTabLabel}>
            {selectedTab?.label || 'Seleccionar tab'}
          </span>
          <ChevronDown 
            size={18} 
            className={`${styles.chevronIcon} ${isOpen ? styles.chevronIconOpen : ''}`}
          />
        </button>
        
        {isOpen && (
          <div className={styles.dropdownMenu}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`${styles.dropdownItem} ${selectedTabId === tab.id ? styles.dropdownItemActive : ''}`}
                onClick={() => handleTabSelect(tab.id)}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TabControl;

