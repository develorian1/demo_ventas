"use client";

import React from 'react';
import { FileText, User, Lock } from 'lucide-react';
import styles from './OrderNotes.module.css';

interface Note {
  id: string;
  type: 'customer' | 'internal';
  content: string;
  author?: string;
  date: string;
}

interface OrderNotesProps {
  customerNotes?: Note[];
  internalNotes?: Note[];
  onAddNote?: (type: 'customer' | 'internal', content: string) => void;
}

const OrderNotes: React.FC<OrderNotesProps> = ({
  customerNotes = [],
  internalNotes = [],
  onAddNote,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={styles.notesContainer}>
      <h3 className={styles.sectionTitle}>
        <FileText size={18} />
        Notas
      </h3>
      
      <div className={styles.notesContent}>
        {customerNotes.length > 0 && (
          <div className={styles.notesSection}>
            <div className={styles.notesSectionHeader}>
              <User size={16} />
              <span className={styles.notesSectionTitle}>Notas del Cliente</span>
            </div>
            <div className={styles.notesList}>
              {customerNotes.map((note) => (
                <div key={note.id} className={styles.noteItem}>
                  <div className={styles.noteContent}>{note.content}</div>
                  <div className={styles.noteMeta}>
                    {note.author && <span className={styles.noteAuthor}>{note.author}</span>}
                    <span className={styles.noteDate}>{formatDate(note.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {internalNotes.length > 0 && (
          <div className={styles.notesSection}>
            <div className={styles.notesSectionHeader}>
              <Lock size={16} />
              <span className={styles.notesSectionTitle}>Notas Internas</span>
            </div>
            <div className={styles.notesList}>
              {internalNotes.map((note) => (
                <div key={note.id} className={styles.noteItem}>
                  <div className={styles.noteContent}>{note.content}</div>
                  <div className={styles.noteMeta}>
                    {note.author && <span className={styles.noteAuthor}>{note.author}</span>}
                    <span className={styles.noteDate}>{formatDate(note.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {customerNotes.length === 0 && internalNotes.length === 0 && (
          <div className={styles.emptyNotes}>
            <p>No hay notas registradas</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderNotes;

