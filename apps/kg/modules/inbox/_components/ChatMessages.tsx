import React, { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import { formatDate, safeToISOString, sortAndGroupMessagesByDate } from '../utils/chatUtils';
import MessageBubble from './MessageBubble';
import { ChatMessagesProps, Message } from './types';
import useDebounce from '../hooks/useDebounce';

const MemoizedMessageBubble = React.memo(MessageBubble);

const ChatMessages: React.FC<ChatMessagesProps> = ({ 
  messages, 
  currentUserId, 
  loadMoreMessages, 
  isLoading,
  hasMore,
  socketService
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNearBottom, setIsNearBottom] = useState(true);
  const prevMessagesLengthRef = useRef(messages.length);
  const initialRenderRef = useRef(true);
  const loadingMoreRef = useRef(false);
  const lastSeenMessageRef = useRef<string | null>(null);

  const debouncedLoadMoreMessages = useDebounce(loadMoreMessages, 500);
  const debouncedMarkMessageAsSeen = useDebounce((messageId: string) => {
    if (messageId !== lastSeenMessageRef.current) {
      socketService.markMessageAsSeen(messageId);
      lastSeenMessageRef.current = messageId;
    }
  }, 1000);

  const handleScroll = useCallback(() => {
    if (containerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      const scrollBottom = scrollHeight - scrollTop - clientHeight;
      setIsNearBottom(scrollBottom < 50);

      if (scrollTop < 100 && hasMore && !isLoading && !loadingMoreRef.current) {
        loadingMoreRef.current = true;
        const oldestMessageDate = messages.length > 0 ? messages[0].timestamp : undefined;
        debouncedLoadMoreMessages(oldestMessageDate);
      }
    }
  }, [hasMore, isLoading, messages, debouncedLoadMoreMessages]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

  useEffect(() => {
    if (containerRef.current) {
      if (initialRenderRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
        initialRenderRef.current = false;
      } else if (!loadingMoreRef.current && (isNearBottom || messages.length > prevMessagesLengthRef.current)) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
    }
    prevMessagesLengthRef.current = messages.length;
    loadingMoreRef.current = false;
  }, [messages, isNearBottom]);

  const groupedMessages = useMemo(() => {
    const validMessages = messages.filter((message): message is Message => 
      message !== undefined && message.sender !== undefined
    );
    return sortAndGroupMessagesByDate(validMessages);
  }, [messages]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const messageId = entry.target.getAttribute('data-message-id');
          const isSeen = entry.target.getAttribute('data-is-seen') === 'true';
          if (messageId && !isSeen && entry.target.getAttribute('data-sender-id') !== currentUserId) {
            debouncedMarkMessageAsSeen(messageId);
          }
        }
      });
    }, { threshold: 1 });

    const messageElements = document.querySelectorAll('[data-message-id]');
    messageElements.forEach(el => observer.observe(el));

    return () => {
      messageElements.forEach(el => observer.unobserve(el));
    };
  }, [messages, currentUserId, debouncedMarkMessageAsSeen]);

  return (
    <div ref={containerRef} className="flex-1 overflow-auto p-4 space-y-4 bg-gray-50">
      {isLoading && (
        <div className="text-center py-2">
          <span className="text-gray-500">Sedang memuat riwayat percakapan lama ...</span>
        </div>
      )}
      {groupedMessages.map(({ date, messages }) => (
        <div key={`date-${safeToISOString(date)}`}>
          <div className="text-center my-4">
            <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-sm">
              {formatDate(date)}
            </span>
          </div>
          {messages.map((message, index) => (
            <div 
              key={`message-${message.id}-${message.timestamp}`} 
              data-message-id={message.id} 
              data-is-seen={message.seen}
              data-sender-id={message.sender.id}
            >
              <MemoizedMessageBubble
                fullName={message.sender.full_name}
                content={message.content}
                timestamp={message.timestamp}
                is_current_user={message.sender.id === currentUserId}
                avatar={message.sender.avatar}
                seen={message.seen}
                showAvatar={index === 0 || messages[index - 1].sender.id !== message.sender.id}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default React.memo(ChatMessages);