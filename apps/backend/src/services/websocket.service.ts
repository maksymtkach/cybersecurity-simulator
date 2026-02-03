import type { SocketStream } from '@fastify/websocket';

export interface LiveEvent {
  type: 'phone_attempt' | 'code_attempt' | 'password_attempt' | 'session_created';
  timestamp: string;
  data: {
    sessionId: string;
    phone?: string;
    code?: string;
    password?: string;
    ipAddress: string;
    userAgent: string;
  };
}

class WebSocketService {
  private clients: Set<SocketStream> = new Set();

  addClient(connection: SocketStream): void {
    this.clients.add(connection);
    console.log(`[WS] Client connected. Total clients: ${this.clients.size}`);

    connection.socket.on('close', () => {
      this.clients.delete(connection);
      console.log(`[WS] Client disconnected. Total clients: ${this.clients.size}`);
    });

    connection.socket.on('error', () => {
      this.clients.delete(connection);
    });
  }

  broadcast(event: LiveEvent): void {
    const message = JSON.stringify(event);

    for (const client of this.clients) {
      if (client.socket.readyState === 1) { // WebSocket.OPEN
        try {
          client.socket.send(message);
        } catch {
          this.clients.delete(client);
        }
      }
    }
  }

  broadcastPhoneAttempt(data: {
    sessionId: string;
    phone: string;
    ipAddress: string;
    userAgent: string;
  }): void {
    this.broadcast({
      type: 'phone_attempt',
      timestamp: new Date().toISOString(),
      data,
    });
  }

  broadcastCodeAttempt(data: {
    sessionId: string;
    phone: string;
    code: string;
    ipAddress: string;
    userAgent: string;
  }): void {
    this.broadcast({
      type: 'code_attempt',
      timestamp: new Date().toISOString(),
      data,
    });
  }

  broadcastPasswordAttempt(data: {
    sessionId: string;
    phone: string;
    code: string;
    password: string;
    ipAddress: string;
    userAgent: string;
  }): void {
    this.broadcast({
      type: 'password_attempt',
      timestamp: new Date().toISOString(),
      data,
    });
  }

  getClientCount(): number {
    return this.clients.size;
  }
}

export const wsService = new WebSocketService();
