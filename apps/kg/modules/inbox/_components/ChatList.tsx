import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import StartNewChatModal from './StartNewChatModal';
import Avatar from 'react-avatar';
import { formatTime } from '../utils/chatUtils';

const DoubleTickIcon = ({ seen }: { seen: boolean }) => (
  <svg viewBox="0 0 16 15" width="16" height="15" className={`fill-current ${seen ? 'text-blue-500' : 'text-gray-400'}`}>
    <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z"></path>
  </svg>
);

const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
  </div>
);

const ChatList = ({ 
  onContactClick, 
  selectedContactId, 
  socketService, 
  conversationList,
  isLoading,
  error,
  onRetry,
  currentUserId,
}: { 
  onContactClick: any; 
  selectedContactId: string | null; 
  socketService: any; 
  conversationList: any[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  currentUserId: string;
}) => {
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [localConversationList, setLocalConversationList] = useState(conversationList);

  const handleConversationListUpdate = useCallback((data: any) => {
    if (data.code === 200) {
      setLocalConversationList(data.data);
    }
  }, []);

  useEffect(() => {
    socketService.onConversationList(handleConversationListUpdate);

    return () => {
      socketService.off('chatConversationList', handleConversationListUpdate);
    };
  }, [socketService, handleConversationListUpdate]);

  useEffect(() => {
    setLocalConversationList(conversationList);
  }, [conversationList]);

  useEffect(() => {
    // Listen for unread count updates
    const handleUnreadCountUpdate = (data: { senderId: string, unreadCount: number }) => {
      setLocalConversationList(prevList =>
        prevList.map(conv =>
          conv.id === data.senderId ? { ...conv, unread_count: data.unreadCount } : conv
        )
      );
    };

    socketService.on('updateUnreadCount', handleUnreadCountUpdate);

    return () => {
      socketService.off('updateUnreadCount', handleUnreadCountUpdate);
    };
  }, [socketService]);

  const handleContactClick = useCallback((contact: any) => {
    if (selectedContactId === contact.id) return;
    
    // Mark all messages as seen for this contact
    socketService.markAllMessagesSeenForContact(contact.id);

    // Update local conversation list to reflect seen status
    setLocalConversationList(prevList =>
      prevList.map(conv =>
        conv.id === contact.id ? { ...conv, unread_count: 0, is_seen: true } : conv
      )
    );

    onContactClick(contact);
  }, [selectedContactId, socketService, onContactClick]);

  const handleStartNewChat = (contact: any) => {
    onContactClick(contact);
    setIsNewChatModalOpen(false);
  };

  const renderContent = () => {
    if (isLoading && localConversationList.length === 0) {
      return <LoadingSpinner />;
    }

    if (error) {
      return (
        <div className="text-center text-red-500 py-4">
          {error}
          <button 
            onClick={onRetry}
            className="ml-2 text-blue-500 hover:text-blue-700 underline"
          >
            Ulang
          </button>
        </div>
      );
    }

    if (conversationList.length > 0) {
      return conversationList.map((conversation) => {
        const isLastMessageFromCurrentUser = conversation.last_message_sender_id === currentUserId;
        const showDoubleTickIcon = isLastMessageFromCurrentUser;
        const messageSeenStatus = isLastMessageFromCurrentUser ? conversation.is_seen : true;

        return (
          <div 
            key={conversation.id} 
            className={`flex items-center space-x-3 rounded-lg p-3 cursor-pointer ${
              selectedContactId === conversation.id 
                ? 'bg-blue-100 hover:bg-blue-200' 
                : 'hover:bg-gray-100'
            }`}
            onClick={() => handleContactClick(conversation)}
          >
            <div className="flex-shrink-0">
              <div className="bg-neutral-100 flex items-center justify-center overflow-hidden rounded-md h-9 w-9 cursor-pointer group">
                {conversation?.avatar ? (
                  <Image
                    src={conversation.avatar}
                    alt={conversation.full_name}
                    width={40}
                    height={40}
                    className="bg-white h-9 w-9 flex text-neutral-600 items-center justify-center font-[700] bg-center"
                  />
                ) : (
                  <Avatar
                    name={conversation.full_name}
                    size="40"
                    round={false}
                  />
                )}
              </div>
            </div>                  
            <div className="flex-1 min-w-0 gap-2">
              <h4 className="text-md font-medium text-gray-900 truncate">{conversation.full_name}</h4>
              <div className="flex items-center">
                {showDoubleTickIcon && (
                  <DoubleTickIcon seen={messageSeenStatus} />
                )}              
                <p className={`text-sm truncate ${conversation.unread_count > 0 ? 'text-slate-500 font-semibold' : 'text-[#667781]'}`}>
                  {conversation.last_message}
                </p>
              </div>
            </div>
            <div className="flex flex-col h-full justify-between items-end">
              <div className={`flex flex-col items-end ${conversation.unread_count > 0 ? 'h-full justify-between' : 'h-full justify-start'}`}>
                <p className="text-xs text-[#667781]">
                  {formatTime(conversation.last_message_time)}
                </p>
                {conversation.unread_count > 0 && (
                  <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-[#25d366] text-xs font-medium text-white mt-1">
                    {conversation.unread_count}
                  </span>
                )}
              </div>
            </div>
          </div>
        )
      });
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <svg className="w-16 h-16 text-[#667781] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path>
        </svg>
        <p className="text-lg font-medium text-[#111b21]">{searchQuery.length > 0 ? "Chat tidak ditemukan" : "Belum ada chat di sini"}</p>
        <p className="text-sm text-[#667781] mt-1">{searchQuery.length > 0 ? "Coba cari dengan kata kunci lain" : "Mulai chat dengan menekan tombol 'Tambah' di atas"}</p>
      </div>
    );
  };

  return (
    <>
      <div className="flex flex-col h-full border-r border-gray-200">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 z-10">
          <h3 className="text-lg font-medium text-gray-900 mb-2 flex items-center justify-between">
            <span>Inbox & Chat</span>
            <div className="flex items-center space-x-2">
              {/* <span className="rounded-lg bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
                {conversationList.length}
              </span> */}
              <button
                className="inline-flex items-center justify-center bg-gray-100 text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground rounded-full w-8 h-8"
                aria-label="New chat"
                onClick={() => setIsNewChatModalOpen(true)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path>
                </svg>
              </button>
            </div>
          </h3>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
            <input 
              type="text" 
              className="w-full rounded-md border border-gray-300 bg-gradient-to-r from-gray-50 to-white py-2 pl-10 pr-10 text-sm transition duration-150 ease-in-out focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500" 
              placeholder="Cari Nama di sini ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none focus:shadow-outline hover:text-gray-700"
                aria-label="Clear Pencarian"
              >
                <svg className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        </div>
        <div className="flex-1 overflow-auto p-3">
          <div className="space-y-2 h-full">
            {renderContent()}
          </div>
        </div>
      </div>

      <StartNewChatModal 
        isNewChatModalOpen={isNewChatModalOpen} 
        setIsNewChatModalOpen={setIsNewChatModalOpen} 
        onStartChat={handleStartNewChat}
        socketService={socketService}
      />
    </>
  );
};

export default ChatList;