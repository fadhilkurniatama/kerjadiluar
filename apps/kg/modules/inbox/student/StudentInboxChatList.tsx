import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Avatar from 'react-avatar';

import { Conversation } from './types';
import { formatDate } from '../utils/chatUtils';

const StudentInboxChatList = ({ 
  onSelectConversation, 
  socketService, 
  selectedUserId
 }: {
  onSelectConversation: (conversation: Conversation) => void;
  socketService: any;
  selectedUserId: any | null;
}) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchConversations = () => {
      if (socketService.isConnected()) {
        setIsLoading(true);
        socketService.emit('v1_get_conversations');
      } else {
        setError('Jaringan tidak tersambung. Silakan refresh halaman.');
        setIsLoading(false);
      }
    };

    const handleConversationsResponse = (response: any) => {
      setIsLoading(false);

      if (response.code === 200) {
        setConversations(response.data.conversations);
      } else {
        setError(response.message);
      }
    };

    const handleConversationsError = (errorMessage: string) => {
      setIsLoading(false);
      setError(errorMessage);
    };

    const handleBroadcastConversationUpdate = (response: any) => {
      const updatedConversation: Conversation = response.data;
      setConversations((prevConversations) => {
        const updatedIndex = prevConversations.findIndex((conversation) => conversation.id === updatedConversation.id);

        // if conversation is not found, add it to the list
        if (updatedIndex === -1) {
          return [updatedConversation, ...prevConversations];
        }

        // if conversation is found
        if (updatedIndex !== -1) {
          // if the current message.timestamp is greater than the previous message.timestamp then replace the conversation, and make it to the top
          if (new Date(updatedConversation.last_message_timestamp).getTime() > new Date(prevConversations[updatedIndex].last_message_timestamp).getTime()) {
            prevConversations[updatedIndex] = updatedConversation;
            return [prevConversations[updatedIndex], ...prevConversations.filter((_, index) => index !== updatedIndex)];
          } 
          
          // if only is_message_seen is updated so replace the conversation
          else if (prevConversations[updatedIndex].is_message_seen !== updatedConversation.is_message_seen) {
            prevConversations[updatedIndex] = updatedConversation;
            return [...prevConversations];
          }

          // if status is updated so replace the conversation
          else if (prevConversations[updatedIndex].status !== updatedConversation.status) {
            prevConversations[updatedIndex] = updatedConversation;
            if (selectedUserId === updatedConversation.id) {
              onSelectConversation(updatedConversation);
            }
            return [...prevConversations];
          }
        }

        return prevConversations;
      });
    }

    socketService.on('v1_get_conversations_response', handleConversationsResponse);
    socketService.on('v1_get_conversations_error', handleConversationsError);
    socketService.on('v1_update_conversation_response', handleBroadcastConversationUpdate);

    fetchConversations();

    return () => {
      socketService.off('v1_get_conversations_response', handleConversationsResponse);
      socketService.off('v1_get_conversations_error', handleConversationsError);
      socketService.off('v1_update_conversation_response', handleBroadcastConversationUpdate);
    };
  }, [socketService]);

  if (isLoading) {
    return <>
      <div className="inset-0 flex items-center justify-center bg-gray-50 bg-opacity-75 py-10">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-gray-600">Sedang memuat percakapan...</p>
        </div>
      </div>
    </>
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">{error}</div>;
  }

  if (conversations.length === 0) {
    return <div className="p-4 text-center">Tidak ada percakapan.</div>;
  }

  return (
    <div className="divide-y divide-gray-200">
      {conversations.map((conversation: Conversation) => (
        <div
          key={conversation.id}
          className="flex items-center p-4 hover:bg-gray-50 cursor-pointer"
          onClick={() => onSelectConversation(conversation)}
        >
          <div className="flex-shrink-0 relative mr-3">
            <div className="bg-neutral-100 flex items-center justify-center overflow-hidden rounded-md h-10 w-10 cursor-pointer group">
              {conversation?.avatar ? (
                <Image
                  src={conversation.avatar}
                  alt={conversation.full_name}
                  width={40}
                  height={40}
                  className="bg-white h-10 w-10 flex text-neutral-600 items-center rounded-md justify-center font-[700] bg-center"
                />
              ) : (
                <Avatar
                  name={conversation.full_name}
                  size="40"
                  round={false}
                />
              )}
            </div>
            <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${conversation.status === "ONLINE" ? 'bg-green-500' : 'bg-gray-400'}`}></div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-900 truncate">
                {conversation.full_name}
              </h3>
              <span className="text-xs text-gray-500">
                {formatDate(new Date(conversation.last_message_timestamp))}
                {/* {new Date(conversation.last_message_timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} */}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1 text-sm truncate text-gray-500">
                {conversation.is_message_from_current_user && <DoubleTickIcon seen={conversation.is_message_seen} />}
                {conversation.last_message}
              </p>
              {conversation.total_unread_messages > 0 && (
                <div className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-blue-500 border-none rounded-full -top-2 -end-2 dark:border-gray-900">
                  {conversation.total_unread_messages > 20 ? '20+' : conversation.total_unread_messages}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const DoubleTickIcon: React.FC<{ seen: boolean }> = ({ seen }) => (
  <svg 
    viewBox="0 0 16 15" 
    width="16" 
    height="15" 
    className={`fill-current ${seen ? 'text-blue-500' : 'text-gray-500'}`}
  >
    <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z" />
  </svg>
);

export default StudentInboxChatList;