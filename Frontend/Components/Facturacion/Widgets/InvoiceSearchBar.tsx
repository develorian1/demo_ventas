"use client";

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import styles from './InvoiceSearchBar.module.css';

interface InvoiceSearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

const InvoiceSearchBar: React.FC<InvoiceSearchBarProps> = ({ 
  onSearch, 
  placeholder = "Buscar por folio, cliente o RFC..." 
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className={styles.searchBarContainer}>
      <form onSubmit={handleSearch} className={styles.searchForm}>
        <div className={styles.searchInputWrapper}>
          <Search className={styles.searchIcon} size={20} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder={placeholder}
            value={searchQuery}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className={styles.searchButton}>
          Buscar
        </button>
      </form>
    </div>
  );
};

export default InvoiceSearchBar;

