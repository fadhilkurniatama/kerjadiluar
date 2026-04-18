import { Server } from 'socket.io';
import type { Server as HTTPServer } from 'http';

let io: Server | null = null;

export function initSocket(httpServer: HTTPServer) {
  io = new Server(httpServer, {
    cors: { origin: '*', methods: ['GET', 'POST'] },
    path: '/api/socket',
  });

  io.on('connection', (socket) => {
    socket.on('chat:join', (roomId: string) => {
      socket.join(roomId);
    });

    socket.on('chat:message', (data: { roomId: string; senderId: string; senderName: string; content: string }) => {
      const message = { ...data, id: Date.now().toString(), createdAt: new Date().toISOString() };
      io!.to(data.roomId).emit('chat:message:received', message);
    });

    socket.on('chat:typing', (data: { roomId: string; userId: string; isTyping: boolean }) => {
      socket.to(data.roomId).emit('chat:typing', data);
    });

    socket.on('chat:read', (data: { roomId: string; userId: string }) => {
      socket.to(data.roomId).emit('chat:read', data);
    });

    socket.on('notification:subscribe', (userId: string) => {
      socket.join(`notif:${userId}`);
    });
  });

  return io;
}

export function getIO(): Server {
  if (!io) throw new Error('Socket.io not initialized');
  return io;
}

export function emitNotification(userId: string, notification: object) {
  if (!io) return;
  io.to(`notif:${userId}`).emit('notification:new', notification);
}
