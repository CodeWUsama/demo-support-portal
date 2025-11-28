"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Conversation, SupportGroup, Feedback, Message } from './types';
import { mockUsers, mockConversations, mockGroups, mockFeedback } from './mockData';

interface AppState {
  currentUser: User | null;
  users: User[];
  conversations: Conversation[];
  groups: SupportGroup[];
  feedback: Feedback[];
  setCurrentUser: (user: User | null) => void;
  addConversation: (conversation: Conversation) => void;
  updateConversation: (id: string, updates: Partial<Conversation>) => void;
  addMessage: (conversationId: string, message: Message) => void;
  closeConversation: (conversationId: string, closedById: string) => void;
  reopenConversation: (conversationId: string) => void;
  addFeedback: (feedback: Feedback) => void;
  updateFeedback: (id: string, updates: Partial<Feedback>) => void;
  addGroup: (group: SupportGroup) => void;
  updateGroup: (id: string, updates: Partial<SupportGroup>) => void;
  deleteGroup: (id: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users] = useState<User[]>(mockUsers);
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [groups, setGroups] = useState<SupportGroup[]>(mockGroups);
  const [feedback, setFeedback] = useState<Feedback[]>(mockFeedback);

  const addConversation = (conversation: Conversation) => {
    setConversations(prev => [...prev, conversation]);
  };

  const updateConversation = (id: string, updates: Partial<Conversation>) => {
    setConversations(prev =>
      prev.map(conv => (conv.id === id ? { ...conv, ...updates } : conv))
    );
  };

  const addMessage = (conversationId: string, message: Message) => {
    setConversations(prev =>
      prev.map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: [...conv.messages, message],
            lastModifiedDate: message.createdDate
          };
        }
        return conv;
      })
    );
  };

  const closeConversation = (conversationId: string, closedById: string) => {
    const now = new Date();
    setConversations(prev =>
      prev.map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            status: 'closed',
            closedDate: now,
            closedById,
            lastModifiedDate: now
          };
        }
        return conv;
      })
    );
  };

  const reopenConversation = (conversationId: string) => {
    const now = new Date();
    setConversations(prev =>
      prev.map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            status: 'open',
            closedDate: undefined,
            closedById: undefined,
            lastModifiedDate: now
          };
        }
        return conv;
      })
    );
  };

  const addFeedback = (newFeedback: Feedback) => {
    setFeedback(prev => [...prev, newFeedback]);
    updateConversation(newFeedback.conversationId, { feedbackId: newFeedback.id });
  };

  const updateFeedback = (id: string, updates: Partial<Feedback>) => {
    setFeedback(prev =>
      prev.map(fb => (fb.id === id ? { ...fb, ...updates } : fb))
    );
  };

  const addGroup = (group: SupportGroup) => {
    setGroups(prev => [...prev, group]);
  };

  const updateGroup = (id: string, updates: Partial<SupportGroup>) => {
    setGroups(prev =>
      prev.map(group => (group.id === id ? { ...group, ...updates } : group))
    );
  };

  const deleteGroup = (id: string) => {
    const hasActiveConversations = conversations.some(
      conv => conv.assignedGroupId === id && conv.status === 'open'
    );
    
    if (!hasActiveConversations) {
      setGroups(prev => prev.filter(group => group.id !== id));
    } else {
      alert('Cannot delete group with active conversations');
    }
  };

  const value: AppState = {
    currentUser,
    users,
    conversations,
    groups,
    feedback,
    setCurrentUser,
    addConversation,
    updateConversation,
    addMessage,
    closeConversation,
    reopenConversation,
    addFeedback,
    updateFeedback,
    addGroup,
    updateGroup,
    deleteGroup
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppStore must be used within an AppProvider');
  }
  return context;
}
