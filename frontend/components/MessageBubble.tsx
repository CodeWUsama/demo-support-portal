"use client";

import React from 'react';
import { Message } from '@/lib/types';

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
}

export default function MessageBubble({ message, isOwnMessage }: MessageBubbleProps) {
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[70%] ${isOwnMessage ? 'order-2' : 'order-1'}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isOwnMessage
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
              : 'bg-white/10 backdrop-blur-md border border-white/20 text-white'
          }`}
        >
          {!isOwnMessage && (
            <div className="text-xs font-semibold mb-1 text-purple-300">
              {message.senderName}
            </div>
          )}
          <p className="text-sm leading-relaxed">{message.text}</p>
          {message.isEdited && (
            <span className="text-xs opacity-60 italic mt-1 block">edited</span>
          )}
        </div>
        <div
          className={`text-xs text-white/60 mt-1 px-2 ${
            isOwnMessage ? 'text-right' : 'text-left'
          }`}
        >
          {formatTime(message.createdDate)}
        </div>
      </div>
    </div>
  );
}
