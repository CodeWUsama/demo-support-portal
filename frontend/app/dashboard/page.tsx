"use client";

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import ConversationList from '@/components/ConversationList';
import ChatInterface from '@/components/ChatInterface';
import Navigation from '@/components/Navigation';
import { Conversation } from '@/lib/types';

export default function DashboardPage() {
  const { currentUser, conversations } = useAppStore();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  const userConversations = conversations.filter(conv => {
    if (currentUser?.userType === 'support_engineer') {
      return conv.assignedEngineerId === currentUser.id;
    } else if (currentUser?.userType === 'manager') {
      return true;
    } else {
      return conv.clientId === currentUser?.id;
    }
  });

  useEffect(() => {
    if (!selectedConversation && userConversations.length > 0) {
      setSelectedConversation(userConversations[0]);
    }
  }, [userConversations, selectedConversation]);

  useEffect(() => {
    if (selectedConversation) {
      const updated = conversations.find(c => c.id === selectedConversation.id);
      if (updated) {
        setSelectedConversation(updated);
      }
    }
  }, [conversations, selectedConversation]);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      
      <div className="flex-1 flex mt-16">
        <div className="w-80 flex-shrink-0">
          <ConversationList
            conversations={userConversations}
            onSelectConversation={setSelectedConversation}
            selectedConversationId={selectedConversation?.id}
          />
        </div>

        <div className="flex-1">
          {selectedConversation ? (
            <ChatInterface conversation={selectedConversation} />
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-12 h-12 text-white/40"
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
                <h2 className="text-xl font-semibold text-white mb-2">No conversations yet</h2>
                <p className="text-white/60">
                  {currentUser?.userType === 'support_engineer' || currentUser?.userType === 'manager'
                    ? 'Waiting for customer inquiries...'
                    : 'Start a conversation to get help'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
