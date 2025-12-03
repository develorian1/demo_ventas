"use client";

import React, { useState, useRef, useEffect } from 'react';
import { CheckCircle, Paperclip, Smile, Bot, Headset } from 'lucide-react';
import { Conversation, Channel } from './ConversationList';
import styles from './ConversationArea.module.css';

export interface Message {
  id: string;
  content: string;
  sender: 'client' | 'agent';
  timestamp: Date;
  agentName?: string;
}

interface ConversationAreaProps {
  conversation: Conversation;
  messages: Message[];
  onSendMessage: (content: string) => void;
  onResolve: () => void;
  isAttending?: boolean;
  onToggleAttending?: (attending: boolean) => void;
}

const getChannelLabel = (channel: Channel): string => {
  switch (channel) {
    case 'whatsapp': return 'WhatsApp';
    case 'facebook': return 'Facebook Messenger';
    case 'instagram': return 'Instagram DM';
  }
};

const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
};

const ConversationArea: React.FC<ConversationAreaProps> = ({
  conversation,
  messages,
  onSendMessage,
  onResolve,
  isAttending: externalIsAttending,
  onToggleAttending,
}) => {
  const [newMessage, setNewMessage] = useState('');
  const [internalIsAttending, setInternalIsAttending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Use external state if provided, otherwise use internal state
  const isAttending = externalIsAttending ?? internalIsAttending;
  
  const handleToggleAttending = () => {
    const newValue = !isAttending;
    if (onToggleAttending) {
      onToggleAttending(newValue);
    } else {
      setInternalIsAttending(newValue);
    }
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [newMessage]);

  const handleSend = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.clientInfo}>
          <div className={styles.avatar}>
            <span>{conversation.clientAvatar}</span>
          </div>
          <div className={styles.clientDetails}>
            <h3 className={styles.clientName}>{conversation.clientName}</h3>
            <span className={`${styles.channelLabel} ${styles[conversation.channel]}`}>
              {getChannelLabel(conversation.channel)}
            </span>
          </div>
        </div>
        <button className={styles.resolveButton} onClick={onResolve}>
          <CheckCircle size={18} />
          Resolver
        </button>
      </div>

      {/* Messages */}
      <div className={styles.messagesContainer}>
        {messages.length === 0 ? (
          <div className={styles.emptyMessages}>
            <p>No hay mensajes en esta conversación</p>
          </div>
        ) : (
          <>
            {messages.map((message, index) => {
              const showDateSeparator = index === 0 || 
                new Date(messages[index - 1].timestamp).toDateString() !== new Date(message.timestamp).toDateString();

              return (
                <React.Fragment key={message.id}>
                  {showDateSeparator && (
                    <div className={styles.dateSeparator}>
                      <span>{message.timestamp.toLocaleDateString('es-ES', { 
                        weekday: 'long', 
                        day: 'numeric', 
                        month: 'long' 
                      })}</span>
                    </div>
                  )}
                  <div className={`${styles.messageWrapper} ${styles[message.sender]}`}>
                    <div className={`${styles.messageBubble} ${styles[message.sender]}`}>
                      {message.sender === 'agent' && message.agentName && (
                        <span className={styles.agentName}>{message.agentName}</span>
                      )}
                      <p className={styles.messageContent}>{message.content}</p>
                      <span className={styles.messageTime}>{formatTime(message.timestamp)}</span>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <div className={styles.inputArea}>
        {/* AI Mode Indicator */}
        {!isAttending && (
          <div className={styles.aiModeIndicator}>
            <Bot size={16} />
            <span>IA atendiendo esta conversación</span>
          </div>
        )}
        
        <div className={`${styles.inputWrapper} ${!isAttending ? styles.inputDisabled : ''}`}>
          <button 
            className={styles.attachButton} 
            type="button" 
            title="Adjuntar archivo"
            disabled={!isAttending}
          >
            <Paperclip size={20} />
          </button>
          <textarea
            ref={textareaRef}
            className={styles.textInput}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isAttending ? "Escribe tu mensaje..." : "Presiona 'Atender' para responder manualmente..."}
            rows={1}
            disabled={!isAttending}
          />
          <button 
            className={styles.emojiButton} 
            type="button" 
            title="Emojis"
            disabled={!isAttending}
          >
            <Smile size={20} />
          </button>
          
          {/* ATENDER button when AI is handling - no send button when attending (user presses Enter) */}
          {!isAttending && (
            <button 
              className={styles.atenderButton} 
              onClick={handleToggleAttending}
              type="button"
              title="Tomar control de la conversación"
            >
              <Headset size={18} />
              <span>Atender</span>
            </button>
          )}
        </div>
        
        {/* Release control button when attending */}
        {isAttending && (
          <button 
            className={styles.releaseButton}
            onClick={handleToggleAttending}
            type="button"
          >
            <Bot size={16} />
            <span>Devolver a IA</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ConversationArea;

