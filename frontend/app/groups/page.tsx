"use client";

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import Navigation from '@/components/Navigation';
import { SupportGroup } from '@/lib/types';

export default function GroupsPage() {
  const { currentUser, groups, users, conversations, addGroup, deleteGroup } = useAppStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');

  if (currentUser?.userType !== 'manager') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
          <p className="text-white/60">Only managers can access this page</p>
        </div>
      </div>
    );
  }

  const handleCreateGroup = () => {
    if (!groupName.trim()) {
      alert('Please enter a group name');
      return;
    }

    const newGroup: SupportGroup = {
      id: `group-${Date.now()}`,
      name: groupName,
      description: groupDescription,
      isDefault: groups.length === 0,
      memberIds: [],
      createdDate: new Date()
    };

    addGroup(newGroup);
    setGroupName('');
    setGroupDescription('');
    setShowCreateModal(false);
  };

  const getGroupStats = (groupId: string) => {
    const groupConvs = conversations.filter(c => c.assignedGroupId === groupId);
    return {
      total: groupConvs.length,
      open: groupConvs.filter(c => c.status === 'open').length,
      closed: groupConvs.filter(c => c.status === 'closed').length
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      
      <div className="pt-20 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Support Groups</h1>
              <p className="text-white/60">Manage your support team organization</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg font-semibold text-white shadow-lg shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Create Group
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {groups.map(group => {
              const stats = getGroupStats(group.id);
              const members = users.filter(u => group.memberIds.includes(u.id));
              
              return (
                <div
                  key={group.id}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-white">{group.name}</h3>
                        {group.isDefault && (
                          <span className="px-2 py-1 bg-green-500/20 text-green-300 text-xs font-semibold rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-white/60 text-sm">{group.description || 'No description'}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-2xl font-bold text-white">{stats.total}</div>
                      <div className="text-xs text-white/60">Total</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-2xl font-bold text-green-300">{stats.open}</div>
                      <div className="text-xs text-white/60">Open</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3">
                      <div className="text-2xl font-bold text-gray-300">{stats.closed}</div>
                      <div className="text-xs text-white/60">Closed</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-white mb-2">
                      Members ({members.length})
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {members.length > 0 ? (
                        members.map(member => (
                          <div
                            key={member.id}
                            className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-white"
                          >
                            {member.name}
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-white/40">No members assigned</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowCreateModal(false)}
          />
          
          <div className="relative bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-xl border border-white/20 rounded-2xl p-8 max-w-lg w-full shadow-2xl shadow-purple-500/20">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h2 className="text-2xl font-bold text-white mb-6">Create Support Group</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Group Name *</label>
                <input
                  type="text"
                  value={groupName}
                  onChange={e => setGroupName(e.target.value)}
                  placeholder="e.g., General Support"
                  className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 outline-none focus:border-purple-400/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Description</label>
                <textarea
                  value={groupDescription}
                  onChange={e => setGroupDescription(e.target.value)}
                  placeholder="What does this group handle?"
                  rows={3}
                  className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 outline-none focus:border-purple-400/50 transition-colors resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-white transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateGroup}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg font-semibold text-white shadow-lg shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Create Group
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
