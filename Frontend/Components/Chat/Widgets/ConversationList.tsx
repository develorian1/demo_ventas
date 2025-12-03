"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home } from 'lucide-react';
import styles from './ConversationList.module.css';

export type Channel = 'whatsapp' | 'facebook' | 'instagram';
export type Priority = 'high' | 'medium' | 'low';

export interface Conversation {
  id: string;
  clientName: string;
  clientAvatar: string;
  channel: Channel;
  priority: Priority;
  lastMessage: string;
  timestamp: Date;
  unreadCount: number;
}

interface ConversationListProps {
  conversations: Conversation[];
  selectedId?: string;
  onSelect: (conversation: Conversation) => void;
}

const getChannelIcon = (channel: Channel) => {
  switch (channel) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={styles.channelIcon} fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={styles.channelIcon} fill="currentColor">
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z"/>
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={styles.channelIcon} fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      );
  }
};

// Use a fixed base time for SSR consistency (matches the base date in Chat.tsx)
const BASE_TIME = new Date('2024-12-10T12:00:00Z');

const getRelativeTime = (date: Date, now: Date = BASE_TIME): string => {
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return 'ahora';
  if (diffMins < 60) return `hace ${diffMins}m`;
  if (diffHours < 24) return `hace ${diffHours}h`;
  if (diffDays === 1) return 'ayer';
  if (diffDays < 7) return `hace ${diffDays}d`;
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
};

const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  selectedId,
  onSelect,
}) => {
  // Use fixed time for initial render (SSR), update to current time after mount
  const [currentTime, setCurrentTime] = useState<Date>(BASE_TIME);

  useEffect(() => {
    // Update to real current time after mount to prevent hydration mismatch
    setCurrentTime(new Date());
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href="/home" className={styles.homeButton} title="Volver al inicio">
          <Home size={20} />
        </Link>
        <h3 className={styles.title}>Conversaciones</h3>
        <span className={styles.count}>{conversations.length}</span>
      </div>

      <div className={styles.list}>
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            className={`${styles.conversationItem} ${
              selectedId === conversation.id ? styles.selected : ''
            }`}
            onClick={() => onSelect(conversation)}
          >
            {/* Avatar */}
            <div className={styles.avatar}>
              <span>{conversation.clientAvatar}</span>
              <div className={`${styles.channelBadge} ${styles[conversation.channel]}`}>
                {getChannelIcon(conversation.channel)}
              </div>
            </div>

            {/* Content */}
            <div className={styles.content}>
              <div className={styles.topRow}>
                <span className={styles.clientName}>{conversation.clientName}</span>
                <span className={styles.timestamp}>
                  {getRelativeTime(conversation.timestamp, currentTime)}
                </span>
              </div>
              <div className={styles.bottomRow}>
                <p className={styles.lastMessage}>{conversation.lastMessage}</p>
                <div className={styles.badges}>
                  {conversation.unreadCount > 0 && (
                    <span className={styles.unreadBadge}>{conversation.unreadCount}</span>
                  )}
                  <span className={`${styles.priorityBadge} ${styles[`priority-${conversation.priority}`]}`}>
                    {conversation.priority === 'high' && 'Alta'}
                    {conversation.priority === 'medium' && 'Media'}
                    {conversation.priority === 'low' && 'Baja'}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ConversationList;

