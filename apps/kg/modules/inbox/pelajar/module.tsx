'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSession } from 'next-auth/react';
import { BaseLayout } from '@kampus-gratis/apps/kg/components'
import ChatList from '../_components/ChatList'
import ChatWindow from '../_components/ChatWindow'
import WelcomeState from '../_components/WelcomeState'
import { socketService } from '../services/socket-io.service';
import useDebounce from '../hooks/useDebounce';
import { Contact, Conversation, Message } from '../_components/types';

const InboxStudentModule: React.FC = () => {
  const [showChatList, setShowChatList] = useState(true)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const selectedContactIdRef = useRef<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationList, setConversationList] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const currentUserIdRef = useRef<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === 'authenticated' && session?.user?.token?.access_token) {
      setAccessToken(session.user.token.access_token as string);
    }
  }, [status, session]);

  const getConversationList = useCallback(() => {
    if (socketService.isConnected()) {
      setIsLoading(true);
      setError(null);
      socketService.getConversationList();
    } else {
      setError('Gagal menyambungkan ke server. Silakan coba lagi.');
      setIsLoading(false);
    }
  }, []);

  const debouncedGetConversationList = useDebounce(getConversationList, 1000);

  useEffect(() => {
    const capitalize = (str: string) => str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    const defaultTitle = 'Inbox & Chat | Kampus Gratis'; // Set your default title here
    
    if (selectedContact) {
      document.title = `Chat ${capitalize(selectedContact.full_name.trim())} - Inbox & Chat | Kampus Gratis`;
    } else {
      document.title = defaultTitle;
    }

    if (
      typeof window !== 'undefined' && currentUserIdRef.current && session?.user?.id && selectedContact 
    ) {
      window.gtag('config', 'G-YWYY60L1FX', {
        page_title: `Chat ${capitalize(selectedContact.full_name.trim())} - Inbox & Chat | Kampus Gratis`,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    } else {
      window.gtag('config', 'G-YWYY60L1FX', {
        page_title: defaultTitle,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }

    // Cleanup function to reset the title when component unmounts
    return () => {
      document.title = defaultTitle;
    };
  }, [selectedContact]);

  useEffect(() => {
    if (accessToken && !isConnected) {
      const socket = socketService.connect(accessToken);

      socket.on('connect', () => {
        setIsConnected(true);
        currentUserIdRef.current = session?.user?.id as string;

        socketService.onConversationList((response: any) => {
          setIsLoading(false);
          if (response.code === 200) {
            setConversationList(response.data);
            setError(null);
          } else {
            setError(response.message || 'Gagal memuat riwayat percakapan.');
            setConversationList([]);
          }
        });

        socketService.onReceiveMessage((message: Message) => {
          console.log("received message:", message);
          if (selectedContactIdRef.current && message.sender.id === selectedContactIdRef.current) {
            setMessages(prevMessages => [...prevMessages, message]);
            // Mark the message as seen since it's for the current chat
            socketService.markMessageAsSeen(message.id);
          } else {
            // If the chat is not currently open, update the conversation list
            setConversationList(prevList => 
              prevList.map(conv => 
                conv.id === message.sender.id 
                  ? { 
                      ...conv, 
                      last_message: message.content, 
                      last_message_time: message.timestamp, 
                      unread_count: (conv.unread_count || 0) + 1,
                      is_seen: false
                    }
                  : conv
              )
            );
          }
        });

        socketService.onMessageSeenUpdate((data: { messageId: string; is_seen: boolean }) => {
          setMessages(prevMessages =>
            prevMessages.map(msg =>
              msg.id === data.messageId ? { ...msg, seen: data.is_seen } : msg
            )
          );
        });

        socketService.on('allMessagesSeen', (data: { contactId: string }) => {
          setConversationList(prevList =>
            prevList.map(conv =>
              conv.id === data.contactId ? { ...conv, unread_count: 0, is_seen: true } : conv
            )
          );
        });

        debouncedGetConversationList();
      });

      socket.on('disconnect', () => {
        setIsConnected(false);
      });

      socket.on('chatError', (error: string) => {
        setError(error);
        setIsLoading(false);
      });

      return () => {
        // socketService.removeAllListeners();
      };
    }
  }, [accessToken, debouncedGetConversationList, session?.user?.id]);

  const handleContactSelect = useCallback(async (contact: Contact) => {
    setSelectedContact(contact);
    selectedContactIdRef.current = contact.id;
    setShowChatList(false);
    setMessages([]);
    setIsLoading(true);
    setHasMore(true);
    
    try {
      const chatHistory = await socketService.getChatHistories(contact.id, undefined, 20);
      setMessages(chatHistory.reverse());
      setHasMore(chatHistory.length === 20);

      // Mark all messages as seen for this contact
      socketService.markAllMessagesSeenForContact(contact.id);

      // Update the conversation list to reflect the messages as seen
      setConversationList(prevList =>
        prevList.map(conv =>
          conv.id === contact.id
            ? { ...conv, unread_count: 0, is_seen: true }
            : conv
        )
      );
    } catch (error) {
      console.error('Failed to fetch chat history:', error);
      setError('Gagal memuat riwayat percakapan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadMoreMessages = useCallback(async (oldestMessageDate?: string) => {
    if (!selectedContact || isLoading || !hasMore) return [];
    setIsLoading(true);
    try {
      const olderMessages = await socketService.getChatHistories(selectedContact.id, oldestMessageDate, 20);
      if (olderMessages.length === 0) {
        setHasMore(false);
      } else {
        setMessages(prevMessages => [...olderMessages.reverse(), ...prevMessages]);
        setHasMore(olderMessages.length === 20);
      }
      return olderMessages;
    } catch (error) {
      console.error('Error loading older messages:', error);
      setError('Gagal memuat riwayat percakapan lama. Silakan coba lagi.');
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [selectedContact, isLoading, hasMore]);

  const sendMessage = useCallback(async (content: string) => {
    if (selectedContact && content.trim()) {
      try {
        const sentMessage = await socketService.sendMessage(selectedContact.id, content);
        setMessages(prevMessages => [...prevMessages, sentMessage]);
        setConversationList(prevList => 
          prevList.map(conv => 
            conv.id === selectedContact.id 
              ? { 
                  ...conv, 
                  last_message: content, 
                  last_message_time: new Date().toISOString(), 
                  last_message_sender_id: currentUserIdRef.current,
                  is_seen: false
                }
              : conv
          )
        );
        return sentMessage;
      } catch (error) {
        console.error('Failed to send message:', error);
        setError('Gagal mengirim pesan. Silakan coba lagi.');
        throw error;
      }
    }
  }, [selectedContact, currentUserIdRef]);

  const memoizedChatList = useMemo(() => (
    <ChatList 
      onContactClick={handleContactSelect}
      selectedContactId={selectedContact?.id || null}
      socketService={socketService}
      conversationList={conversationList}
      isLoading={isLoading}
      error={error}
      onRetry={getConversationList}
      currentUserId={currentUserIdRef.current as string}
    />
  ), [handleContactSelect, selectedContact, conversationList, isLoading, error, getConversationList]);

  const memoizedChatWindow = useMemo(() => {
    if (!selectedContact) {
      return <WelcomeState />;
    }

    return (
      <ChatWindow 
        key={`chat-window-${selectedContact.id}`}
        contact={selectedContact}
        onBack={() => {
          setSelectedContact(null);
          selectedContactIdRef.current = null;
          setShowChatList(true);
        }}
        messages={messages}
        sendMessage={sendMessage}
        socketService={socketService}
        currentUserId={currentUserIdRef.current as string}
        isLoading={isLoading}
        hasMore={hasMore}
        loadMoreMessages={loadMoreMessages}
      />
    );
  }, [selectedContact, messages, sendMessage, isLoading, hasMore, loadMoreMessages]);

  return (
    <BaseLayout>
      <div className="mx-auto my-4 w-full max-w-[1440px] h-[calc(100vh-186px)] overflow-hidden sm:h-[calc(100vh-174px)]">
        <div className="h-full rounded-lg border border-gray-200 bg-white shadow-lg flex flex-col md:flex-row">
          <div className={`${showChatList ? 'block' : 'hidden'} md:block md:w-4/12 h-full`}>
            {memoizedChatList}
          </div>
          <div className={`${!showChatList ? 'block' : 'hidden'} md:block md:w-8/12 lg:w-3/4 h-full`}>
            {memoizedChatWindow}
          </div>
        </div>
      </div>
    </BaseLayout>
  )
}

export default React.memo(InboxStudentModule);