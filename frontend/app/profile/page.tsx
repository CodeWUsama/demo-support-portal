"use client";

import React from 'react';
import { useAppStore } from '@/lib/store';
import Navigation from '@/components/Navigation';

export default function ProfilePage() {
  const { currentUser, conversations } = useAppStore();

  if (!currentUser) {
    return null;
  }

  const userConversations = conversations.filter(conv => conv.clientId === currentUser.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      
      <div className="pt-20 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">Profile</h1>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50">
                <span className="text-3xl font-bold text-white">
                  {currentUser.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{currentUser.name}</h2>
                <p className="text-white/60 capitalize">{currentUser.userType.replace('_', ' ')}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-white/60 mb-1">Email</label>
                <p className="text-white">{currentUser.email}</p>
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-1">Member Since</label>
                <p className="text-white">
                  {new Date(currentUser.createdDate).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
              </div>
              {currentUser.company && (
                <div>
                  <label className="block text-sm text-white/60 mb-1">Company</label>
                  <p className="text-white">{currentUser.company}</p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">{userConversations.length}</div>
              <div className="text-white/60">Total Conversations</div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">
                {userConversations.filter(c => c.status === 'open').length}
              </div>
              <div className="text-white/60">Open Conversations</div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">
                {userConversations.filter(c => c.status === 'closed').length}
              </div>
              <div className="text-white/60">Closed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
