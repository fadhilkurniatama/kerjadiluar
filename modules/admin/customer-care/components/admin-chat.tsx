'use client';

import { useEffect, useRef, useState } from 'react';
import { useSocket } from '@/context/socket-context';
import { Send, Users } from 'lucide-react';

type ChatMessage = {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  createdAt: string;
};

type ChatRoom = {
  userId: string;
  userName: string;
  lastMessage?: string;
  unread: number;
};

export default function AdminChat() {
  const { socket, isConnected } = useSocket();
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [activeRoom, setActiveRoom] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>({});
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!socket) return;

    socket.on('chat:message:received', (msg: ChatMessage) => {
      const roomId = `chat:${msg.senderId}`;
      setMessages((prev) => ({ ...prev, [roomId]: [...(prev[roomId] ?? []), msg] }));
      setRooms((prev) => {
        const exists = prev.find((r) => r.userId === msg.senderId);
        if (exists) {
          return prev.map((r) => r.userId === msg.senderId
            ? { ...r, lastMessage: msg.content, unread: activeRoom?.userId === msg.senderId ? 0 : r.unread + 1 }
            : r);
        }
        return [...prev, { userId: msg.senderId, userName: msg.senderName, lastMessage: msg.content, unread: 1 }];
      });
    });

    return () => { socket.off('chat:message:received'); };
  }, [socket, activeRoom]);

  useEffect(() => {
    if (activeRoom) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeRoom]);

  function selectRoom(room: ChatRoom) {
    setActiveRoom(room);
    setRooms((prev) => prev.map((r) => r.userId === room.userId ? { ...r, unread: 0 } : r));
    if (socket) socket.emit('chat:join', `chat:${room.userId}`);
  }

  function handleSend() {
    if (!input.trim() || !socket || !activeRoom) return;
    const roomId = `chat:${activeRoom.userId}`;
    socket.emit('chat:message', { roomId, senderId: 'admin', senderName: 'Admin', content: input.trim() });
    setInput('');
  }

  const activeMessages = activeRoom ? (messages[`chat:${activeRoom.userId}`] ?? []) : [];

  return (
    <div className="flex rounded-xl border border-gray-200 overflow-hidden" style={{ height: 520 }}>
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-100 bg-gray-50 flex flex-col">
        <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3">
          <Users className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-semibold text-gray-700">Percakapan Aktif</span>
          <span className={`ml-auto h-2 w-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-gray-300'}`} />
        </div>
        <div className="flex-1 overflow-y-auto">
          {rooms.length === 0 && (
            <p className="p-4 text-xs text-gray-400 text-center">Belum ada percakapan masuk.</p>
          )}
          {rooms.map((room) => (
            <button key={room.userId} onClick={() => selectRoom(room)}
              className={`w-full text-left px-4 py-3 border-b border-gray-100 hover:bg-white transition-colors ${activeRoom?.userId === room.userId ? 'bg-white' : ''}`}>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900 truncate">{room.userName}</p>
                {room.unread > 0 && (
                  <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">{room.unread}</span>
                )}
              </div>
              {room.lastMessage && <p className="mt-0.5 text-xs text-gray-400 truncate">{room.lastMessage}</p>}
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex flex-1 flex-col bg-white">
        {!activeRoom ? (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-sm text-gray-400">Pilih percakapan untuk membalas</p>
          </div>
        ) : (
          <>
            <div className="border-b border-gray-100 px-4 py-3">
              <p className="text-sm font-semibold text-gray-900">{activeRoom.userName}</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeMessages.map((msg) => {
                const isAdmin = msg.senderId === 'admin';
                return (
                  <div key={msg.id} className={`flex ${isAdmin ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs rounded-2xl px-4 py-2 text-sm ${isAdmin ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                      <p>{msg.content}</p>
                      <p className={`mt-1 text-xs ${isAdmin ? 'text-blue-200' : 'text-gray-400'}`}>
                        {new Date(msg.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>
            <div className="border-t border-gray-100 p-3 flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Balas pesan..."
                className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400" />
              <button onClick={handleSend} disabled={!input.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white disabled:opacity-40">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
