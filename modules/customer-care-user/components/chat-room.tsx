'use client';

import { useEffect, useRef, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Send } from 'lucide-react';
import { useSocket } from '@/context/socket-context';

type ChatMessage = {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  createdAt: string;
};

export default function ChatRoom() {
  const { data: session } = useSession();
  const { socket, isConnected } = useSocket();
  const userId = (session?.user as any)?.id ?? '';
  const userName = session?.user?.name ?? 'User';
  const roomId = `chat:${userId}`;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!socket) return;
    socket.emit('chat:join', roomId);

    socket.on('chat:message:received', (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on('chat:typing', (data: { userId: string; isTyping: boolean }) => {
      if (data.userId !== userId) setIsTyping(data.isTyping);
    });

    return () => {
      socket.off('chat:message:received');
      socket.off('chat:typing');
    };
  }, [socket, roomId, userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSend() {
    if (!input.trim() || !socket) return;
    socket.emit('chat:message', { roomId, senderId: userId, senderName: userName, content: input.trim() });
    setInput('');
  }

  function handleTyping(value: string) {
    setInput(value);
    if (!socket) return;
    socket.emit('chat:typing', { roomId, userId, isTyping: true });
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => {
      socket.emit('chat:typing', { roomId, userId, isTyping: false });
    }, 1500);
  }

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white overflow-hidden" style={{ height: 480 }}>
      <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3">
        <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-gray-300'}`} />
        <span className="text-sm font-medium text-gray-700">{isConnected ? 'Terhubung dengan Admin' : 'Menghubungkan...'}</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-center text-sm text-gray-400 mt-8">Mulai percakapan dengan admin kami.</p>
        )}
        {messages.map((msg) => {
          const isMe = msg.senderId === userId;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs rounded-2xl px-4 py-2 text-sm ${isMe ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                {!isMe && <p className="mb-1 text-xs font-semibold text-gray-500">{msg.senderName}</p>}
                <p>{msg.content}</p>
                <p className={`mt-1 text-xs ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                  {new Date(msg.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        })}
        {isTyping && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-gray-100 px-4 py-2 text-sm text-gray-500">Admin sedang mengetik...</div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-gray-100 p-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => handleTyping(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ketik pesan..."
          className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400"
        />
        <button onClick={handleSend} disabled={!input.trim() || !isConnected}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white disabled:opacity-40">
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
