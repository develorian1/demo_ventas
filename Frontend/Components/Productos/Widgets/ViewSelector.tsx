"use client";

import React from 'react';
import { Table, Grid } from 'lucide-react';
import styles from './ViewSelector.module.css';

export type ViewMode = 'table' | 'cards';

interface ViewSelectorProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

const ViewSelector: React.FC<ViewSelectorProps> = ({ 
  currentView, 
  onViewChange 
}) => {
  return (
    <div className={styles.viewSelectorContainer}>
      <div className={styles.viewSelector}>
        <button
          className={`${styles.viewButton} ${currentView === 'table' ? styles.active : ''}`}
          onClick={() => onViewChange('table')}
          title="Vista de tabla"
        >
          <Table size={18} />
          <span>Tabla</span>
        </button>
        <button
          className={`${styles.viewButton} ${currentView === 'cards' ? styles.active : ''}`}
          onClick={() => onViewChange('cards')}
          title="Vista de tarjetas"
        >
          <Grid size={18} />
          <span>Tarjetas</span>
        </button>
      </div>
    </div>
  );
};

export default ViewSelector;




