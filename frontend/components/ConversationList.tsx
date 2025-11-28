"use client";

import React, { useState } from 'react';
import { Conversation } from '@/lib/types';
import { useAppStore } from '@/lib/store';

interface ConversationListProps {
  conversations: Conversation[];
  onSelectConversation: (conversation: Conversation) => void;
  selectedConversationId?: string;
}

export default function ConversationList({
  conversations,
  onSelectConversation,
  selectedConversationId
}: ConversationListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'closed'>('all');
  const { currentUser } = useAppStore();

  const formatDate = (date: Date) => {
    const now = new Date();
    const messageDate = new Date(date);
    const diffInHours = (now.getTime() - messageDate.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return messageDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    } else if (diffInHours < 168) {
      return messageDate.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return messageDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getLastMessage = (conversation: Conversation) => {
    const lastMsg = conversation.messages[conversation.messages.length - 1];
    return lastMsg ? lastMsg.text : 'No messages yet';
  };

  const filteredConversations = conversations
    .filter(conv => {
      if (statusFilter !== 'all' && conv.status !== statusFilter) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          conv.clientName.toLowerCase().includes(query) ||
          conv.clientEmail.toLowerCase().includes(query) ||
          conv.messages.some(msg => msg.text.toLowerCase().includes(query))
        );
      }
      return true;
    })
    .sort((a, b) => new Date(b.lastModifiedDate).getTime() - new Date(a.lastModifiedDate).getTime());

  return (
    <div className="flex flex-col h-full bg-white/5 backdrop-blur-xl border-r border-white/10">
      <div className="px-4 py-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white mb-3">Conversations</h2>
        
        <div className="relative mb-3">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 outline-none focus:border-purple-400/50 transition-colors"
          />
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <div className="flex gap-2">
          {(['all', 'open', 'closed'] as const).map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                statusFilter === status
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <div className="mt-2 text-xs text-white/60">
          {filteredConversations.length} conversation{filteredConversations.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredConversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full px-4 text-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-3">
              <svg
                className="w-8 h-8 text-white/40"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <p className="text-white/60 text-sm">No conversations found</p>
          </div>
        ) : (
          filteredConversations.map(conv => (
            <button
              key={conv.id}
              onClick={() => onSelectConversation(conv)}
              className={`w-full px-4 py-4 border-b border-white/5 hover:bg-white/5 transition-colors text-left ${
                selectedConversationId === conv.id ? 'bg-white/10' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-1">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white truncate">
                    {currentUser?.userType === 'support_engineer' || currentUser?.userType === 'manager'
                      ? conv.clientName
                      : conv.assignedEngineerName || 'Support Team'}
                  </h3>
                </div>
                <span className="text-xs text-white/60 ml-2 flex-shrink-0">
                  {formatDate(conv.lastModifiedDate)}
                </span>
              </div>
              <p className="text-sm text-white/60 truncate mb-2">{getLastMessage(conv)}</p>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                    conv.status === 'open'
                      ? 'bg-green-500/20 text-green-300'
                      : 'bg-gray-500/20 text-gray-300'
                  }`}
                >
                  {conv.status}
                </span>
                {conv.messages.length > 0 && (
                  <span className="text-xs text-white/40">
                    {conv.messages.length} message{conv.messages.length !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
