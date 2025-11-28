"use client";

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Conversation, Message, User } from '@/lib/types';

interface StartConversationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (conversation: Conversation) => void;
}

export default function StartConversationModal({
  isOpen,
  onClose,
  onSuccess
}: StartConversationModalProps) {
  const [accessType, setAccessType] = useState<'guest' | 'register' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { addConversation, setCurrentUser, groups } = useAppStore();

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      userType: accessType === 'guest' ? 'guest' : 'registered',
      createdDate: new Date()
    };

    const defaultGroup = groups.find(g => g.isDefault) || groups[0];
    const conversationId = `conv-${Date.now()}`;
    
    const initialMessage: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: newUser.id,
      senderName: newUser.name,
      senderType: 'client',
      text: message,
      createdDate: new Date(),
      isEdited: false
    };

    const newConversation: Conversation = {
      id: conversationId,
      clientId: newUser.id,
      clientName: newUser.name,
      clientEmail: newUser.email,
      assignedGroupId: defaultGroup.id,
      status: 'open',
      createdDate: new Date(),
      lastModifiedDate: new Date(),
      messages: [initialMessage]
    };

    setCurrentUser(newUser);
    addConversation(newConversation);
    onSuccess(newConversation);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-xl border border-white/20 rounded-2xl p-8 max-w-lg w-full shadow-2xl shadow-purple-500/20">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-2xl font-bold text-white mb-2">Start a Conversation</h2>
        <p className="text-white/60 mb-6">Get help from our support team</p>

        {!accessType ? (
          <div className="space-y-3">
            <button
              onClick={() => setAccessType('guest')}
              className="w-full p-6 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/30 rounded-xl text-left transition-all duration-200 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Continue as Guest</h3>
                  <p className="text-sm text-white/60">Quick access - just provide your name and email</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setAccessType('register')}
              className="w-full p-6 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/30 rounded-xl text-left transition-all duration-200 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Create Account</h3>
                  <p className="text-sm text-white/60">Full features with conversation history</p>
                </div>
              </div>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 outline-none focus:border-purple-400/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 outline-none focus:border-purple-400/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Message</label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="How can we help you?"
                rows={4}
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 outline-none focus:border-purple-400/50 transition-colors resize-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setAccessType(null)}
                className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-white transition-all duration-200"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg font-semibold text-white shadow-lg shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Start Chat
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
