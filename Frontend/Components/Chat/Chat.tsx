"use client";

import React, { useState } from 'react';
import ConversationList, { Conversation, Channel, Priority } from './Widgets/ConversationList';
import ConversationArea, { Message } from './Widgets/ConversationArea';
import ClientContext, { ClientData } from './Widgets/ClientContext';
import styles from './Chat.module.css';

// Helper function to create dates relative to a fixed base time (for SSR consistency)
const createRelativeDate = (minutesAgo: number): Date => {
  // Use a fixed base date to ensure server and client render the same
  const baseDate = new Date('2024-12-10T12:00:00Z');
  return new Date(baseDate.getTime() - minutesAgo * 60 * 1000);
};

// Sample conversations data
const sampleConversations: Conversation[] = [
  {
    id: '1',
    clientName: 'María García',
    clientAvatar: 'MG',
    channel: 'whatsapp',
    priority: 'high',
    lastMessage: 'Hola, necesito ayuda con mi pedido #1234, no ha llegado aún...',
    timestamp: createRelativeDate(5), // 5 min ago
    unreadCount: 3,
  },
  {
    id: '2',
    clientName: 'Carlos López',
    clientAvatar: 'CL',
    channel: 'facebook',
    priority: 'medium',
    lastMessage: '¿Tienen disponible el producto en color azul?',
    timestamp: createRelativeDate(2 * 60), // 2 hours ago
    unreadCount: 1,
  },
  {
    id: '3',
    clientName: 'Ana Martínez',
    clientAvatar: 'AM',
    channel: 'instagram',
    priority: 'low',
    lastMessage: 'Gracias por la información, lo voy a pensar',
    timestamp: createRelativeDate(4 * 60), // 4 hours ago
    unreadCount: 0,
  },
  {
    id: '4',
    clientName: 'Juan Pérez',
    clientAvatar: 'JP',
    channel: 'whatsapp',
    priority: 'medium',
    lastMessage: '¿Cuál es el horario de atención los sábados?',
    timestamp: createRelativeDate(24 * 60), // 1 day ago
    unreadCount: 0,
  },
  {
    id: '5',
    clientName: 'Laura Sánchez',
    clientAvatar: 'LS',
    channel: 'facebook',
    priority: 'high',
    lastMessage: 'Urgente: Mi pago no se procesó correctamente',
    timestamp: createRelativeDate(30), // 30 min ago
    unreadCount: 2,
  },
  {
    id: '6',
    clientName: 'Pedro Ruiz',
    clientAvatar: 'PR',
    channel: 'instagram',
    priority: 'low',
    lastMessage: 'Me encantó el producto, ¿tienen más colores?',
    timestamp: createRelativeDate(3 * 24 * 60), // 3 days ago
    unreadCount: 0,
  },
];

// Sample messages for selected conversation
const sampleMessages: Record<string, Message[]> = {
  '1': [
    {
      id: 'm1',
      content: 'Hola, buenos días. ¿En qué puedo ayudarle?',
      sender: 'agent',
      timestamp: createRelativeDate(10),
      agentName: 'Soporte',
    },
    {
      id: 'm2',
      content: 'Hola, necesito ayuda con mi pedido #1234, no ha llegado aún y ya pasaron 5 días.',
      sender: 'client',
      timestamp: createRelativeDate(8),
    },
    {
      id: 'm3',
      content: 'Entiendo su preocupación. Permítame verificar el estado de su pedido.',
      sender: 'agent',
      timestamp: createRelativeDate(7),
      agentName: 'Soporte',
    },
    {
      id: 'm4',
      content: 'He revisado y su pedido está en tránsito. Debería llegar mañana.',
      sender: 'agent',
      timestamp: createRelativeDate(6),
      agentName: 'Soporte',
    },
    {
      id: 'm5',
      content: '¿Pueden darme el número de guía para rastrearlo?',
      sender: 'client',
      timestamp: createRelativeDate(5),
    },
  ],
  '5': [
    {
      id: 'm1',
      content: 'Hola Laura, ¿en qué podemos ayudarte?',
      sender: 'agent',
      timestamp: createRelativeDate(45),
      agentName: 'Ventas',
    },
    {
      id: 'm2',
      content: 'Urgente: Mi pago no se procesó correctamente. Me cobraron dos veces.',
      sender: 'client',
      timestamp: createRelativeDate(30),
    },
  ],
};

// Sample client data
const sampleClientData: Record<string, ClientData> = {
  '1': {
    id: '1',
    name: 'María García',
    email: 'maria.garcia@email.com',
    phone: '+52 55 1234 5678',
    customerSince: new Date('2023-03-15'),
    lastPurchase: new Date('2024-11-20'),
    isVip: true,
    totalPurchases: 15,
    totalSpent: 45680,
    recentHistory: [
      { id: 'h1', type: 'ticket', description: 'Consulta sobre envío', date: new Date('2024-11-18'), status: 'resolved' },
      { id: 'h2', type: 'call', description: 'Seguimiento de pedido', date: new Date('2024-11-10'), status: 'completed' },
      { id: 'h3', type: 'ticket', description: 'Cambio de dirección', date: new Date('2024-10-25'), status: 'resolved' },
    ],
    notes: [
      { id: 'n1', content: 'Cliente preferencial, siempre pide factura', author: 'Ventas', date: new Date('2024-09-15') },
      { id: 'n2', content: 'Prefiere contacto por WhatsApp', author: 'Soporte', date: new Date('2024-08-20') },
    ],
  },
  '5': {
    id: '5',
    name: 'Laura Sánchez',
    email: 'laura.sanchez@email.com',
    phone: '+52 33 9876 5432',
    customerSince: new Date('2024-01-10'),
    lastPurchase: new Date('2024-12-01'),
    isVip: false,
    totalPurchases: 3,
    totalSpent: 8500,
    recentHistory: [
      { id: 'h1', type: 'ticket', description: 'Problema con pago', date: new Date('2024-12-03'), status: 'open' },
    ],
    notes: [],
  },
};

// Default client data for conversations without specific data
const defaultClientData: ClientData = {
  id: '0',
  name: 'Cliente',
  email: 'cliente@email.com',
  phone: '+52 00 0000 0000',
  customerSince: new Date('2024-01-01'),
  lastPurchase: null,
  isVip: false,
  totalPurchases: 0,
  totalSpent: 0,
  recentHistory: [],
  notes: [],
};

// Main Chat Component (standalone, no sidebar/topbar)
const Chat: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(sampleConversations[0]);
  const [conversations, setConversations] = useState(sampleConversations);
  const [messages, setMessages] = useState<Record<string, Message[]>>(sampleMessages);

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    // Mark as read
    setConversations(prev => 
      prev.map(c => c.id === conversation.id ? { ...c, unreadCount: 0 } : c)
    );
  };

  const handleSendMessage = (content: string) => {
    if (!selectedConversation) return;

    // Use a counter-based ID to avoid Date.now() hydration issues
    const messageId = `m-${selectedConversation.id}-${messages[selectedConversation.id]?.length || 0}`;
    const newMessage: Message = {
      id: messageId,
      content,
      sender: 'agent',
      timestamp: new Date(), // This is fine in event handlers (client-side only)
      agentName: 'Soporte',
    };

    setMessages(prev => ({
      ...prev,
      [selectedConversation.id]: [...(prev[selectedConversation.id] || []), newMessage],
    }));

    // Update last message in conversation list
    setConversations(prev =>
      prev.map(c =>
        c.id === selectedConversation.id
          ? { ...c, lastMessage: content, timestamp: new Date() } // This is fine in event handlers
          : c
      )
    );
  };

  const handleResolve = () => {
    if (!selectedConversation) return;
    // In a real app, this would mark the conversation as resolved
    alert(`Conversación con ${selectedConversation.clientName} marcada como resuelta`);
  };

  const handleAddNote = (note: string) => {
    // In a real app, this would save the note to the backend
    console.log('New note:', note);
  };

  const currentMessages = selectedConversation ? messages[selectedConversation.id] || [] : [];
  const currentClientData = selectedConversation 
    ? sampleClientData[selectedConversation.id] || { 
        ...defaultClientData, 
        id: selectedConversation.id,
        name: selectedConversation.clientName 
      }
    : defaultClientData;

  return (
    <div className={styles.chatPage}>
      <div className={styles.inboxContainer}>
        {/* Left Panel - Conversation List */}
        <div className={styles.conversationListPanel}>
          <ConversationList
            conversations={conversations}
            selectedId={selectedConversation?.id}
            onSelect={handleSelectConversation}
          />
        </div>

        {/* Center Panel - Conversation Area */}
        <div className={styles.conversationAreaPanel}>
          {selectedConversation ? (
            <ConversationArea
              conversation={selectedConversation}
              messages={currentMessages}
              onSendMessage={handleSendMessage}
              onResolve={handleResolve}
            />
          ) : (
            <div className={styles.noConversation}>
              <p>Selecciona una conversación para comenzar</p>
            </div>
          )}
        </div>

        {/* Right Panel - Client Context */}
        <div className={styles.clientContextPanel}>
          {selectedConversation ? (
            <ClientContext
              client={currentClientData}
              onAddNote={handleAddNote}
            />
          ) : (
            <div className={styles.noClient}>
              <p>Sin cliente seleccionado</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;
