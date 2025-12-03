"use client";

import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  ShoppingBag, 
  Crown, 
  Ticket, 
  PhoneCall, 
  StickyNote,
  Plus,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import styles from './ClientContext.module.css';

export interface HistoryItem {
  id: string;
  type: 'ticket' | 'call';
  description: string;
  date: Date;
  status: 'open' | 'resolved' | 'completed';
}

export interface NoteItem {
  id: string;
  content: string;
  author: string;
  date: Date;
}

export interface ClientData {
  id: string;
  name: string;
  email: string;
  phone: string;
  customerSince: Date;
  lastPurchase: Date | null;
  isVip: boolean;
  totalPurchases: number;
  totalSpent: number;
  recentHistory: HistoryItem[];
  notes: NoteItem[];
}

interface ClientContextProps {
  client: ClientData;
  onAddNote: (note: string) => void;
}

const formatDate = (date: Date | null): string => {
  if (!date) return 'N/A';
  return date.toLocaleDateString('es-ES', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  });
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amount);
};

const getStatusLabel = (status: string): string => {
  switch (status) {
    case 'open': return 'Abierto';
    case 'resolved': return 'Resuelto';
    case 'completed': return 'Completado';
    default: return status;
  }
};

const ClientContext: React.FC<ClientContextProps> = ({ client, onAddNote }) => {
  const [newNote, setNewNote] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    crm: true,
    history: true,
    notes: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      onAddNote(newNote.trim());
      setNewNote('');
    }
  };

  return (
    <div className={styles.container}>
      {/* Client Header */}
      <div className={styles.clientHeader}>
        <div className={styles.clientAvatar}>
          <span>{client.name.split(' ').map(n => n[0]).join('').substring(0, 2)}</span>
          {client.isVip && (
            <div className={styles.vipBadge}>
              <Crown size={12} />
            </div>
          )}
        </div>
        <div className={styles.clientName}>
          <h3>{client.name}</h3>
          {client.isVip && <span className={styles.vipLabel}>Cliente VIP</span>}
        </div>
      </div>

      {/* CRM Data Section */}
      <div className={styles.section}>
        <button 
          className={styles.sectionHeader} 
          onClick={() => toggleSection('crm')}
        >
          <span className={styles.sectionTitle}>
            <User size={16} />
            Datos CRM
          </span>
          {expandedSections.crm ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expandedSections.crm && (
          <div className={styles.sectionContent}>
            <div className={styles.dataItem}>
              <Mail size={14} className={styles.dataIcon} />
              <div className={styles.dataContent}>
                <span className={styles.dataLabel}>Email</span>
                <span className={styles.dataValue}>{client.email}</span>
              </div>
            </div>
            
            <div className={styles.dataItem}>
              <Phone size={14} className={styles.dataIcon} />
              <div className={styles.dataContent}>
                <span className={styles.dataLabel}>Teléfono</span>
                <span className={styles.dataValue}>{client.phone}</span>
              </div>
            </div>
            
            <div className={styles.dataItem}>
              <Calendar size={14} className={styles.dataIcon} />
              <div className={styles.dataContent}>
                <span className={styles.dataLabel}>Cliente desde</span>
                <span className={styles.dataValue}>{formatDate(client.customerSince)}</span>
              </div>
            </div>
            
            <div className={styles.dataItem}>
              <ShoppingBag size={14} className={styles.dataIcon} />
              <div className={styles.dataContent}>
                <span className={styles.dataLabel}>Última compra</span>
                <span className={styles.dataValue}>{formatDate(client.lastPurchase)}</span>
              </div>
            </div>

            <div className={styles.statsRow}>
              <div className={styles.statCard}>
                <span className={styles.statValue}>{client.totalPurchases}</span>
                <span className={styles.statLabel}>Compras</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>{formatCurrency(client.totalSpent)}</span>
                <span className={styles.statLabel}>Total gastado</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recent History Section */}
      <div className={styles.section}>
        <button 
          className={styles.sectionHeader} 
          onClick={() => toggleSection('history')}
        >
          <span className={styles.sectionTitle}>
            <Ticket size={16} />
            Historial Reciente
          </span>
          {expandedSections.history ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expandedSections.history && (
          <div className={styles.sectionContent}>
            {client.recentHistory.length === 0 ? (
              <p className={styles.emptyState}>Sin historial reciente</p>
            ) : (
              <div className={styles.historyList}>
                {client.recentHistory.map((item) => (
                  <div key={item.id} className={styles.historyItem}>
                    <div className={`${styles.historyIcon} ${styles[item.type]}`}>
                      {item.type === 'ticket' ? <Ticket size={14} /> : <PhoneCall size={14} />}
                    </div>
                    <div className={styles.historyContent}>
                      <span className={styles.historyDescription}>{item.description}</span>
                      <div className={styles.historyMeta}>
                        <span className={styles.historyDate}>{formatDate(item.date)}</span>
                        <span className={`${styles.historyStatus} ${styles[item.status]}`}>
                          {getStatusLabel(item.status)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Internal Notes Section */}
      <div className={styles.section}>
        <button 
          className={styles.sectionHeader} 
          onClick={() => toggleSection('notes')}
        >
          <span className={styles.sectionTitle}>
            <StickyNote size={16} />
            Notas Internas
          </span>
          {expandedSections.notes ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expandedSections.notes && (
          <div className={styles.sectionContent}>
            <div className={styles.addNoteForm}>
              <textarea
                className={styles.noteInput}
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Agregar una nota..."
                rows={2}
              />
              <button
                className={styles.addNoteButton}
                onClick={handleAddNote}
                disabled={!newNote.trim()}
                type="button"
              >
                <Plus size={16} />
                Agregar
              </button>
            </div>

            {client.notes.length === 0 ? (
              <p className={styles.emptyState}>Sin notas registradas</p>
            ) : (
              <div className={styles.notesList}>
                {client.notes.map((note) => (
                  <div key={note.id} className={styles.noteCard}>
                    <p className={styles.noteContent}>{note.content}</p>
                    <div className={styles.noteMeta}>
                      <span className={styles.noteAuthor}>{note.author}</span>
                      <span className={styles.noteDate}>{formatDate(note.date)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientContext;

