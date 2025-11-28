export type UserType = 'guest' | 'registered' | 'support_engineer' | 'manager';

export type ConversationStatus = 'open' | 'closed' | 'archived';

export type MessageSender = 'client' | 'support';

export interface User {
  id: string;
  email: string;
  name: string;
  userType: UserType;
  createdDate: Date;
  lastLogin?: Date;
  phone?: string;
  company?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderType: MessageSender;
  text: string;
  createdDate: Date;
  isEdited: boolean;
  editHistory?: string[];
}

export interface Conversation {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  assignedGroupId: string;
  assignedEngineerId?: string;
  assignedEngineerName?: string;
  status: ConversationStatus;
  createdDate: Date;
  lastModifiedDate: Date;
  closedDate?: Date;
  closedById?: string;
  messages: Message[];
  feedbackId?: string;
}

export interface SupportGroup {
  id: string;
  name: string;
  description: string;
  isDefault: boolean;
  memberIds: string[];
  createdDate: Date;
}

export interface Feedback {
  id: string;
  conversationId: string;
  clientId: string;
  engineerId?: string;
  rating: number;
  comment?: string;
  createdDate: Date;
  isEditable: boolean;
}
