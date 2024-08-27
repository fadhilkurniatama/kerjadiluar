import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  private listeners: { [event: string]: ((data: any) => void)[] } = {};

  connect(token: string) {
    if(this.socket) {
      this.socket.disconnect();
    }

    // const URL = "http://localhost:7000/io/inbox";
    const URL_PROD = "https://api.kampusgratis.id/io/inbox";

    this.socket = io(URL_PROD, {
      auth: { token },
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      this.reattachListeners();
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from socket server');
    });

    this.socket.onAny((event, ...args) => {
      console.log('Received event:', event, ...args);
    });

    return this.socket;
  }

  isConnected() {
    return this.socket?.connected || false;
  }

  onDisconnect(callback: () => void) {
    if (this.socket) {
      this.socket.on('disconnect', callback);
    }
  }

  emit(event: string, data: any) {
    if(this.socket) {
      this.socket.emit(event, data);
    } else {
      console.error('Socket is not connected. Cannot emit event:', event);
    }
  }

  on(event: string, callback: (data: any) => void) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);

    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event: string, callback: (data: any) => void) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  private reattachListeners() {
    Object.entries(this.listeners).forEach(([event, callbacks]) => {
      callbacks.forEach(callback => {
        if (this.socket) {
          this.socket.on(event, callback);
        }
      });
    });
  }
}

export const socketService = new SocketService();