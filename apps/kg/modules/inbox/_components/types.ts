export interface Conversation {
  id: string;
  full_name: string;
  avatar: string;
  last_message: string;
  last_message_time: string;
  unread_count: number;
  join_since: string;
}

export interface Message {
  id: string;
  content: string;
  timestamp: string;
  is_current_user: boolean;
  seen: boolean;
  sender: {
    id: string;
    full_name: string;
    avatar: string;
  };
  sender_id?: string; // Add this line
  receiver_id: string; // Add this line
}

export interface Contact {
  id: string;
  full_name: string;
  avatar: string;
  join_since: string;
}

export interface ChatListProps {
  onContactClick: (contact: Contact) => void;
  selectedContactId: string | null;
  socketService: any;
  conversationList: Conversation[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  currentUserId: string;
}

export interface ChatWindowProps {
  contact: Contact;
  onBack: () => void;
  sendMessage: (content: string) => Promise<Message>;
  socketService: any;
  currentUserId: string;
  messages: Message[];
  setMessages?: React.Dispatch<React.SetStateAction<Message[]>>;
  isLoading: boolean;
  hasMore: boolean;
  loadMoreMessages: (oldestMessageDate?: string) => Promise<Message[]>;
}

export interface ChatMessagesProps {
  messages: Message[];
  currentUserId: string;
  loadMoreMessages: (oldestMessageDate?: string) => Promise<any[]>;
  // onMessageSeen: (messageId: string) => void;
  isLoading?: boolean;
  hasMore: boolean;
  socketService: any;
}