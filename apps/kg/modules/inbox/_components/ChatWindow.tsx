import Image from 'next/image';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Avatar from 'react-avatar';
import toast from 'react-hot-toast';
import ChatMessages from './ChatMessages';
import { ChatWindowProps, Message } from './types';

const ChatWindow: React.FC<ChatWindowProps> = ({ contact, onBack, sendMessage, currentUserId, messages, loadMoreMessages, hasMore, isLoading, socketService }) => {
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback((smooth = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'end' });
    }
  }, []);

  useEffect(() => {
    // Mark unseen messages as seen when they come into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const messageId = entry.target.getAttribute('data-message-id');
          const isSeen = entry.target.getAttribute('data-is-seen') === 'true';
          if (messageId && !isSeen) {
            socketService.markMessageAsSeen(messageId);
          }
        }
      });
    }, { threshold: 1 });

    const messageElements = document.querySelectorAll('[data-message-id]');
    messageElements.forEach(el => observer.observe(el));

    return () => {
      messageElements.forEach(el => observer.unobserve(el));
    };
  }, [messages, socketService]);

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBack();
      }
    };

    document.addEventListener('keydown', handleEscKey);

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [onBack]);

  const handleSendMessage = useCallback(async () => {
    if (inputMessage.trim()) {
      try {
        await sendMessage(inputMessage);
        setInputMessage('');
        scrollToBottom();
      } catch (error) {
        console.error('Error sending message:', error);
        toast.error('Failed to send message. Please try again.');
      }
    }
  }, [inputMessage, sendMessage, scrollToBottom]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  }, [handleSendMessage]);

  return (
    <div className="flex h-full flex-col">
      {/* Chat Header */}
      <div className="border-b border-gray-200 px-4 py-3 flex items-center space-x-3">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-800">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <div className="bg-neutral-100 flex items-center justify-center overflow-hidden rounded-md h-10 w-10">
          {contact?.avatar ? (
            <Image
              src={contact.avatar}
              alt={contact.full_name}
              width={40}
              height={40}
              className="bg-white h-10 w-10 flex text-neutral-600 items-center justify-center font-[700] bg-center"
            />
          ) : (
            <Avatar
              name={contact.full_name}
              size="40"
              round={false}
            />
          )}        
        </div>
        <div>
          <h3 className="text-lg font-medium text-gray-900">{contact.full_name}</h3>
          <p className="text-sm text-gray-500 truncate">Pelajar sejak {contact.join_since}</p>
        </div>
      </div>
      
      {/* Chat Messages */}
      <ChatMessages
        messages={messages}
        currentUserId={currentUserId}
        loadMoreMessages={loadMoreMessages}
        isLoading={isLoading}
        hasMore={hasMore}
        socketService={socketService}
      />
      <div ref={messagesEndRef} />
      
      {/* Chat Input */}
      <div className="border-t border-gray-200 px-4 py-3 bg-white">
        <div className="flex items-center space-x-2">
          <input
            autoFocus
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ketik pesan di sini ..."
            className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={handleSendMessage}
            className="bg-blue-500 text-white rounded-full p-2 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <svg className="h-6 w-6 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ChatWindow);