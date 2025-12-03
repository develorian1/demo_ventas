"use client";

import React from 'react';
import { Edit, Trash2, Users } from 'lucide-react';
import styles from './GroupList.module.css';

export interface CustomerGroup {
  id: string;
  name: string;
  description?: string;
  memberCount: number;
  discount?: number;
}

interface GroupListProps {
  groups: CustomerGroup[];
  onEdit?: (group: CustomerGroup) => void;
  onDelete?: (group: CustomerGroup) => void;
  onSelect?: (group: CustomerGroup) => void;
  selectedGroupId?: string;
}

const GroupList: React.FC<GroupListProps> = ({
  groups,
  onEdit,
  onDelete,
  onSelect,
  selectedGroupId,
}) => {
  return (
    <div className={styles.widget}>
      <h3 className={styles.widgetTitle}>Lista de Grupos</h3>
      {groups.length === 0 ? (
        <div className={styles.emptyState}>
          <Users size={48} className={styles.emptyIcon} />
          <p>No hay grupos creados</p>
        </div>
      ) : (
        <div className={styles.groupsList}>
          {groups.map((group) => (
            <div
              key={group.id}
              className={`${styles.groupCard} ${selectedGroupId === group.id ? styles.groupCardSelected : ''}`}
              onClick={() => onSelect?.(group)}
            >
              <div className={styles.groupHeader}>
                <div className={styles.groupInfo}>
                  <h4 className={styles.groupName}>{group.name}</h4>
                  {group.description && (
                    <p className={styles.groupDescription}>{group.description}</p>
                  )}
                </div>
                <div className={styles.groupIcon}>
                  <Users size={20} />
                </div>
              </div>

              <div className={styles.groupStats}>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Miembros</span>
                  <span className={styles.statValue}>{group.memberCount}</span>
                </div>
                {group.discount !== undefined && (
                  <div className={styles.statItem}>
                    <span className={styles.statLabel}>Descuento</span>
                    <span className={styles.statValue}>{group.discount}%</span>
                  </div>
                )}
              </div>

              <div className={styles.groupActions}>
                {onEdit && (
                  <button
                    className={styles.actionButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(group);
                    }}
                    title="Editar grupo"
                  >
                    <Edit size={16} />
                  </button>
                )}
                {onDelete && (
                  <button
                    className={`${styles.actionButton} ${styles.deleteButton}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(group);
                    }}
                    title="Eliminar grupo"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GroupList;

