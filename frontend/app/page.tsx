"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import StartConversationModal from '@/components/StartConversationModal';
import { mockUsers } from '@/lib/mockData';

export default function Home() {
  const router = useRouter();
  const { setCurrentUser } = useAppStore();
  const [showStartModal, setShowStartModal] = useState(false);

  const handleQuickLogin = (userType: 'client' | 'engineer' | 'manager') => {
    let user;
    switch (userType) {
      case 'client':
        user = mockUsers.find(u => u.userType === 'registered');
        break;
      case 'engineer':
        user = mockUsers.find(u => u.userType === 'support_engineer');
        break;
      case 'manager':
        user = mockUsers.find(u => u.userType === 'manager');
        break;
    }
    
    if (user) {
      setCurrentUser(user);
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="px-6 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-white">SupportHub</span>
            </div>
            <button
              onClick={() => setShowStartModal(true)}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-full font-semibold text-white shadow-lg shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Get Started
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-white/5 backdrop-blur-md border border-white/20 rounded-full text-sm text-white/80">
                ✨ Real-time Customer Support Platform
              </span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Connect with{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Support Teams
              </span>
              {' '}Instantly
            </h1>
            
            <p className="text-xl md:text-2xl text-white/70 mb-12 leading-relaxed">
              Streamline customer conversations with real-time messaging, organized support groups, and seamless feedback collection.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setShowStartModal(true)}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-full font-semibold text-white text-lg shadow-2xl shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Start Conversation
              </button>
              <button
                onClick={() => handleQuickLogin('client')}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border-2 border-white/20 hover:border-white/30 rounded-full font-semibold text-white text-lg backdrop-blur-sm transition-all duration-300"
              >
                View Demo
              </button>
            </div>

            {/* Quick Login for Demo */}
            <div className="mt-12 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl max-w-2xl mx-auto">
              <p className="text-sm text-white/60 mb-3">Quick Demo Login:</p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => handleQuickLogin('client')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm text-white transition-all duration-200"
                >
                  👤 Client View
                </button>
                <button
                  onClick={() => handleQuickLogin('engineer')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm text-white transition-all duration-200"
                >
                  💼 Support Engineer
                </button>
                <button
                  onClick={() => handleQuickLogin('manager')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm text-white transition-all duration-200"
                >
                  📊 Manager Dashboard
                </button>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-24">
            <div className="group p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/50">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Real-Time Messaging</h3>
              <p className="text-white/60 leading-relaxed">Instant conversations between clients and support teams with live typing indicators and message updates.</p>
            </div>

            <div className="group p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-pink-500/20 hover:-translate-y-2 transition-all duration-500">
              <div className="w-14 h-14 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-pink-500/50">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Support Groups</h3>
              <p className="text-white/60 leading-relaxed">Organize support engineers into teams and automatically route conversations to the right people.</p>
            </div>

            <div className="group p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-2 transition-all duration-500">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/50">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Feedback Collection</h3>
              <p className="text-white/60 leading-relaxed">Gather ratings and comments after conversations to improve support quality and track performance.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Start Conversation Modal */}
      <StartConversationModal
        isOpen={showStartModal}
        onClose={() => setShowStartModal(false)}
        onSuccess={() => router.push('/dashboard')}
      />
    </div>
  );
}
