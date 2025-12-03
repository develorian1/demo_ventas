"use client";

import React, { useState } from 'react';
import { Plus, X, Search } from 'lucide-react';
import styles from './GroupMembers.module.css';

export interface Customer {
  id: string;
  name: string;
  email: string;
}

export interface GroupMembersData {
  members: Customer[];
  availableCustomers: Customer[];
}

interface GroupMembersProps {
  data: GroupMembersData;
  onChange?: (data: GroupMembersData) => void;
  readOnly?: boolean;
}

const GroupMembers: React.FC<GroupMembersProps> = ({
  data,
  onChange,
  readOnly = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAvailableCustomers = data.availableCustomers.filter(
    (customer) =>
      !data.members.some((member) => member.id === customer.id) &&
      (customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAddMember = (customer: Customer) => {
    if (onChange && !readOnly) {
      onChange({
        members: [...data.members, customer],
        availableCustomers: data.availableCustomers,
      });
      setSearchQuery('');
    }
  };

  const handleRemoveMember = (customerId: string) => {
    if (onChange && !readOnly) {
      onChange({
        members: data.members.filter((member) => member.id !== customerId),
        availableCustomers: data.availableCustomers,
      });
    }
  };

  return (
    <div className={styles.widget}>
      <h3 className={styles.widgetTitle}>Miembros del Grupo</h3>

      {!readOnly && (
        <div className={styles.searchSection}>
          <div className={styles.searchInputWrapper}>
            <Search className={styles.searchIcon} size={18} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Buscar clientes para agregar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {searchQuery && filteredAvailableCustomers.length > 0 && (
            <div className={styles.searchResults}>
              {filteredAvailableCustomers.slice(0, 5).map((customer) => (
                <div
                  key={customer.id}
                  className={styles.searchResultItem}
                  onClick={() => handleAddMember(customer)}
                >
                  <div className={styles.customerInfo}>
                    <span className={styles.customerName}>{customer.name}</span>
                    <span className={styles.customerEmail}>{customer.email}</span>
                  </div>
                  <Plus size={18} className={styles.addIcon} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className={styles.membersSection}>
        <div className={styles.membersHeader}>
          <span className={styles.membersCount}>
            {data.members.length} miembro{data.members.length !== 1 ? 's' : ''}
          </span>
        </div>

        {data.members.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No hay miembros en este grupo</p>
          </div>
        ) : (
          <div className={styles.membersList}>
            {data.members.map((member) => (
              <div key={member.id} className={styles.memberCard}>
                <div className={styles.memberInfo}>
                  <span className={styles.memberName}>{member.name}</span>
                  <span className={styles.memberEmail}>{member.email}</span>
                </div>
                {!readOnly && (
                  <button
                    className={styles.removeButton}
                    onClick={() => handleRemoveMember(member.id)}
                    title="Eliminar del grupo"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GroupMembers;

