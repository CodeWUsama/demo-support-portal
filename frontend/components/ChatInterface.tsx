"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Conversation, Message } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import MessageBubble from './MessageBubble';
import FeedbackModal from './FeedbackModal';

interface ChatInterfaceProps {
  conversation: Conversation;
}

export default function ChatInterface({ conversation }: ChatInterfaceProps) {
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { currentUser, addMessage, closeConversation, reopenConversation } = useAppStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation.messages]);

  const handleSendMessage = () => {
    if (!messageText.trim() || !currentUser) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      conversationId: conversation.id,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderType: currentUser.userType === 'support_engineer' ? 'support' : 'client',
      text: messageText,
      createdDate: new Date(),
      isEdited: false
    };

    addMessage(conversation.id, newMessage);
    setMessageText('');

    // Simulate support engineer typing response (for demo)
    if (currentUser.userType !== 'support_engineer') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
      }, 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCloseConversation = () => {
    if (currentUser && confirm('Are you sure you want to close this conversation?')) {
      closeConversation(conversation.id, currentUser.id);
      // Show feedback modal if user is client
      if (currentUser.userType !== 'support_engineer' && currentUser.userType !== 'manager') {
        setTimeout(() => setShowFeedbackModal(true), 500);
      }
    }
  };

  const handleReopenConversation = () => {
    if (confirm('Are you sure you want to reopen this conversation?')) {
      reopenConversation(conversation.id);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              {currentUser?.userType === 'support_engineer' || currentUser?.userType === 'manager'
                ? conversation.clientName
                : 'Support Chat'}
            </h2>
            <p className="text-sm text-white/60">
              {currentUser?.userType === 'support_engineer' || currentUser?.userType === 'manager'
                ? conversation.clientEmail
                : conversation.assignedEngineerName
                ? `with ${conversation.assignedEngineerName}`
                : 'Waiting for support...'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                conversation.status === 'open'
                  ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                  : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'
              }`}
            >
              {conversation.status}
            </span>
            {conversation.status === 'open' && (
              <button
                onClick={handleCloseConversation}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm text-white transition-all duration-200"
              >
                Close
              </button>
            )}
            {conversation.status === 'closed' && (
              <button
                onClick={handleReopenConversation}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm text-white transition-all duration-200"
              >
                Reopen
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
        {conversation.messages.map(message => (
          <MessageBubble
            key={message.id}
            message={message}
            isOwnMessage={message.senderId === currentUser?.id}
          />
        ))}
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      {conversation.status === 'open' && (
        <div className="bg-white/5 backdrop-blur-xl border-t border-white/10 px-6 py-4">
          <div className="flex items-end gap-3">
            <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3">
              <textarea
                value={messageText}
                onChange={e => setMessageText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="w-full bg-transparent text-white placeholder-white/40 outline-none resize-none max-h-32"
                rows={1}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!messageText.trim()}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl font-semibold text-white shadow-lg shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        conversationId={conversation.id}
      />
    </div>
  );
}
