"use client";

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import styles from './InternalNotes.module.css';

export interface Note {
  id: string;
  content: string;
  author: string;
  date: string;
}

export interface InternalNotesData {
  notes: Note[];
}

interface InternalNotesProps {
  data: InternalNotesData;
  onChange?: (data: InternalNotesData) => void;
  readOnly?: boolean;
}

const InternalNotes: React.FC<InternalNotesProps> = ({ 
  data, 
  onChange, 
  readOnly = false 
}) => {
  const [newNote, setNewNote] = useState('');

  const handleAddNote = () => {
    if (newNote.trim() && onChange && !readOnly) {
      const note: Note = {
        id: `note-${Date.now()}`,
        content: newNote.trim(),
        author: 'Usuario Actual', // TODO: Get from auth context
        date: new Date().toISOString(),
      };
      onChange({ notes: [...data.notes, note] });
      setNewNote('');
    }
  };

  const handleRemoveNote = (id: string) => {
    if (onChange && !readOnly) {
      onChange({ notes: data.notes.filter(note => note.id !== id) });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-ES');
  };

  return (
    <div className={styles.widget}>
      <h3 className={styles.widgetTitle}>Notas Internas</h3>
      
      {!readOnly && (
        <div className={styles.addNoteSection}>
          <textarea
            className={styles.noteInput}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Agregar una nota interna..."
            rows={3}
          />
          <button
            className={styles.addButton}
            onClick={handleAddNote}
            type="button"
            disabled={!newNote.trim()}
          >
            <Plus size={18} />
            Agregar Nota
          </button>
        </div>
      )}

      <div className={styles.notesList}>
        {data.notes.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No hay notas registradas</p>
          </div>
        ) : (
          data.notes.map((note) => (
            <div key={note.id} className={styles.noteCard}>
              <div className={styles.noteHeader}>
                <div className={styles.noteMeta}>
                  <span className={styles.noteAuthor}>{note.author}</span>
                  <span className={styles.noteDate}>{formatDate(note.date)}</span>
                </div>
                {!readOnly && (
                  <button
                    className={styles.removeButton}
                    onClick={() => handleRemoveNote(note.id)}
                    type="button"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
              <div className={styles.noteContent}>{note.content}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default InternalNotes;

