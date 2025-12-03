"use client";

import React, { useState } from 'react';
import { Search, UserPlus } from 'lucide-react';
import styles from './ClientSelector.module.css';

interface Client {
  id: string;
  name: string;
  email?: string;
  phone?: string;
}

interface ClientSelectorProps {
  clients?: Client[];
  selectedClient?: Client | null;
  onSelectClient?: (client: Client) => void;
  onCreateNew?: () => void;
  onSearch?: (query: string) => void;
}

const ClientSelector: React.FC<ClientSelectorProps> = ({
  clients = [],
  selectedClient,
  onSelectClient,
  onCreateNew,
  onSearch,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch?.(query);
    setShowResults(query.length > 0);
  };

  const handleSelectClient = (client: Client) => {
    onSelectClient?.(client);
    setShowResults(false);
    setSearchQuery('');
  };

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles.clientSelectorContainer}>
      <h3 className={styles.sectionTitle}>
        <UserPlus size={18} />
        Seleccionar Cliente
      </h3>
      
      <div className={styles.selectorContent}>
        {selectedClient ? (
          <div className={styles.selectedClient}>
            <div className={styles.selectedClientInfo}>
              <span className={styles.clientName}>{selectedClient.name}</span>
              {selectedClient.email && (
                <span className={styles.clientEmail}>{selectedClient.email}</span>
              )}
            </div>
            <button
              className={styles.changeButton}
              onClick={() => onSelectClient?.(null as any)}
            >
              Cambiar
            </button>
          </div>
        ) : (
          <div className={styles.searchContainer}>
            <div className={styles.searchInputWrapper}>
              <Search className={styles.searchIcon} size={18} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Buscar cliente por nombre o email..."
                value={searchQuery}
                onChange={handleSearch}
                onFocus={() => setShowResults(searchQuery.length > 0)}
              />
            </div>
            
            {showResults && (
              <div className={styles.resultsDropdown}>
                {filteredClients.length > 0 ? (
                  filteredClients.map((client) => (
                    <button
                      key={client.id}
                      className={styles.clientOption}
                      onClick={() => handleSelectClient(client)}
                    >
                      <div className={styles.clientOptionInfo}>
                        <span className={styles.clientOptionName}>{client.name}</span>
                        {client.email && (
                          <span className={styles.clientOptionEmail}>{client.email}</span>
                        )}
                      </div>
                    </button>
                  ))
                ) : (
                  <div className={styles.noResults}>
                    <p>No se encontraron clientes</p>
                    {onCreateNew && (
                      <button
                        className={styles.createButton}
                        onClick={onCreateNew}
                      >
                        <UserPlus size={16} />
                        Crear Nuevo Cliente
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {onCreateNew && !showResults && (
              <button
                className={styles.createNewButton}
                onClick={onCreateNew}
              >
                <UserPlus size={18} />
                Crear Nuevo Cliente
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientSelector;

