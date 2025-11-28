import { User, Conversation, SupportGroup, Feedback, Message } from './types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'sarah@example.com',
    name: 'Sarah Johnson',
    userType: 'registered',
    createdDate: new Date('2024-01-15'),
    lastLogin: new Date('2024-11-27'),
    company: 'Acme Corp'
  },
  {
    id: 'user-2',
    email: 'guest@temp.com',
    name: 'John Guest',
    userType: 'guest',
    createdDate: new Date('2024-11-27')
  },
  {
    id: 'engineer-1',
    email: 'mike@support.com',
    name: 'Mike Smith',
    userType: 'support_engineer',
    createdDate: new Date('2024-01-01'),
    lastLogin: new Date('2024-11-28')
  },
  {
    id: 'engineer-2',
    email: 'emma@support.com',
    name: 'Emma Davis',
    userType: 'support_engineer',
    createdDate: new Date('2024-01-01'),
    lastLogin: new Date('2024-11-28')
  },
  {
    id: 'manager-1',
    email: 'lisa@support.com',
    name: 'Lisa Manager',
    userType: 'manager',
    createdDate: new Date('2024-01-01'),
    lastLogin: new Date('2024-11-28')
  }
];

// Mock Support Groups
export const mockGroups: SupportGroup[] = [
  {
    id: 'group-1',
    name: 'General Support',
    description: 'Handles general customer inquiries',
    isDefault: true,
    memberIds: ['engineer-1', 'engineer-2'],
    createdDate: new Date('2024-01-01')
  },
  {
    id: 'group-2',
    name: 'Technical Support',
    description: 'Handles technical issues and bugs',
    isDefault: false,
    memberIds: ['engineer-1'],
    createdDate: new Date('2024-01-01')
  }
];

// Mock Messages
const mockMessages: Message[] = [
  {
    id: 'msg-1',
    conversationId: 'conv-1',
    senderId: 'user-1',
    senderName: 'Sarah Johnson',
    senderType: 'client',
    text: "Hi, I'm trying to enable the analytics dashboard but I can't find the settings option. Can you help?",
    createdDate: new Date('2024-11-27T10:00:00'),
    isEdited: false
  },
  {
    id: 'msg-2',
    conversationId: 'conv-1',
    senderId: 'engineer-1',
    senderName: 'Mike Smith',
    senderType: 'support',
    text: "I'd be happy to help you enable the analytics dashboard! Let me guide you through it. First, can you tell me if you're logged in as an admin user?",
    createdDate: new Date('2024-11-27T10:02:00'),
    isEdited: false
  },
  {
    id: 'msg-3',
    conversationId: 'conv-1',
    senderId: 'user-1',
    senderName: 'Sarah Johnson',
    senderType: 'client',
    text: "Oh, I'm not sure. How do I check that?",
    createdDate: new Date('2024-11-27T10:03:00'),
    isEdited: false
  },
  {
    id: 'msg-4',
    conversationId: 'conv-1',
    senderId: 'engineer-1',
    senderName: 'Mike Smith',
    senderType: 'support',
    text: "No problem! Click on your profile icon in the top right corner. If you see 'Account Type: Admin' listed there, you're all set.",
    createdDate: new Date('2024-11-27T10:04:00'),
    isEdited: false
  },
  {
    id: 'msg-5',
    conversationId: 'conv-2',
    senderId: 'user-2',
    senderName: 'John Guest',
    senderType: 'client',
    text: "I was trying to upload a file and it just spins forever",
    createdDate: new Date('2024-11-27T14:00:00'),
    isEdited: false
  },
  {
    id: 'msg-6',
    conversationId: 'conv-2',
    senderId: 'engineer-2',
    senderName: 'Emma Davis',
    senderType: 'support',
    text: "Thank you for reaching out! I'm sorry you're experiencing this issue. Could you tell me more about the file you're trying to upload? What type and size is it?",
    createdDate: new Date('2024-11-27T14:02:00'),
    isEdited: false
  },
  {
    id: 'msg-7',
    conversationId: 'conv-3',
    senderId: 'user-1',
    senderName: 'Sarah Johnson',
    senderType: 'client',
    text: "How do I reset my password?",
    createdDate: new Date('2024-11-20T09:00:00'),
    isEdited: false
  },
  {
    id: 'msg-8',
    conversationId: 'conv-3',
    senderId: 'engineer-1',
    senderName: 'Mike Smith',
    senderType: 'support',
    text: "To reset your password, click on 'Forgot Password' on the login page and enter your email. You'll receive a reset link within a few minutes.",
    createdDate: new Date('2024-11-20T09:02:00'),
    isEdited: false
  },
  {
    id: 'msg-9',
    conversationId: 'conv-3',
    senderId: 'user-1',
    senderName: 'Sarah Johnson',
    senderType: 'client',
    text: "Perfect, got it! Thank you!",
    createdDate: new Date('2024-11-20T09:05:00'),
    isEdited: false
  }
];

// Mock Conversations
export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    clientId: 'user-1',
    clientName: 'Sarah Johnson',
    clientEmail: 'sarah@example.com',
    assignedGroupId: 'group-1',
    assignedEngineerId: 'engineer-1',
    assignedEngineerName: 'Mike Smith',
    status: 'open',
    createdDate: new Date('2024-11-27T10:00:00'),
    lastModifiedDate: new Date('2024-11-27T10:04:00'),
    messages: mockMessages.filter(m => m.conversationId === 'conv-1')
  },
  {
    id: 'conv-2',
    clientId: 'user-2',
    clientName: 'John Guest',
    clientEmail: 'guest@temp.com',
    assignedGroupId: 'group-1',
    assignedEngineerId: 'engineer-2',
    assignedEngineerName: 'Emma Davis',
    status: 'open',
    createdDate: new Date('2024-11-27T14:00:00'),
    lastModifiedDate: new Date('2024-11-27T14:02:00'),
    messages: mockMessages.filter(m => m.conversationId === 'conv-2')
  },
  {
    id: 'conv-3',
    clientId: 'user-1',
    clientName: 'Sarah Johnson',
    clientEmail: 'sarah@example.com',
    assignedGroupId: 'group-1',
    assignedEngineerId: 'engineer-1',
    assignedEngineerName: 'Mike Smith',
    status: 'closed',
    createdDate: new Date('2024-11-20T09:00:00'),
    lastModifiedDate: new Date('2024-11-20T09:05:00'),
    closedDate: new Date('2024-11-20T09:10:00'),
    closedById: 'engineer-1',
    feedbackId: 'feedback-1',
    messages: mockMessages.filter(m => m.conversationId === 'conv-3')
  }
];

// Mock Feedback
export const mockFeedback: Feedback[] = [
  {
    id: 'feedback-1',
    conversationId: 'conv-3',
    clientId: 'user-1',
    engineerId: 'engineer-1',
    rating: 5,
    comment: 'Super helpful and quick response! Thank you!',
    createdDate: new Date('2024-11-20T09:12:00'),
    isEditable: false
  }
];
