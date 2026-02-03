import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { SocketStream } from '@fastify/websocket';
import { analyticsService } from '../services/analytics.service.js';
import { cleanupService } from '../services/cleanup.service.js';
import { wsService } from '../services/websocket.service.js';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'admin123';

function generateToken(): string {
  return Buffer.from(`${Date.now()}-${Math.random().toString(36)}`).toString('base64');
}

const activeSessions = new Map<string, { createdAt: Date; expiresAt: Date }>();

setInterval(() => {
  const now = new Date();
  for (const [token, session] of activeSessions.entries()) {
    if (session.expiresAt < now) {
      activeSessions.delete(token);
    }
  }
}, 60000);

async function adminAuthMiddleware(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  const token = request.cookies['admin_token'];

  if (!token) {
    return reply.status(401).send({ error: 'Необхідна авторизація' });
  }

  const session = activeSessions.get(token);
  if (!session || session.expiresAt < new Date()) {
    activeSessions.delete(token);
    return reply.status(401).send({ error: 'Сесія закінчилась. Увійдіть знову.' });
  }
}

export async function adminRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.post<{
    Body: { username: string; password: string };
  }>('/login', async (request, reply) => {
    const { username, password } = request.body ?? {};

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      const token = generateToken();
      const now = new Date();
      const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

      activeSessions.set(token, { createdAt: now, expiresAt });

      reply.setCookie('admin_token', token, {
        path: '/',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60,
      });

      return { success: true, message: 'Успішний вхід' };
    }

    return reply.status(401).send({ success: false, error: 'Невірний логін або пароль' });
  });

  fastify.post('/logout', async (request, reply) => {
    const token = request.cookies['admin_token'];
    if (token) {
      activeSessions.delete(token);
    }

    reply.clearCookie('admin_token', { path: '/' });
    return { success: true, message: 'Ви вийшли з системи' };
  });

  fastify.get('/auth/status', async (request, reply) => {
    const token = request.cookies['admin_token'];

    if (!token) {
      return { authenticated: false };
    }

    const session = activeSessions.get(token);
    if (!session || session.expiresAt < new Date()) {
      activeSessions.delete(token);
      reply.clearCookie('admin_token', { path: '/' });
      return { authenticated: false };
    }

    return { authenticated: true };
  });

  fastify.get('/live', { websocket: true }, (connection: SocketStream, request: FastifyRequest) => {
    const token = request.cookies['admin_token'];
    const session = token ? activeSessions.get(token) : null;

    if (!session || session.expiresAt < new Date()) {
      connection.socket.close(4001, 'Unauthorized');
      return;
    }

    wsService.addClient(connection);

    connection.socket.send(JSON.stringify({
      type: 'connected',
      timestamp: new Date().toISOString(),
      data: { message: 'Підключено до трансляції' },
    }));
  });

  fastify.get('/stats/conversion', { preHandler: adminAuthMiddleware }, async () => {
    return analyticsService.getConversionStats();
  });

  fastify.get<{
    Querystring: { hours?: string };
  }>('/stats/timeline', { preHandler: adminAuthMiddleware }, async (request) => {
    const hours = parseInt(request.query.hours ?? '24', 10);
    return analyticsService.getTimelineStats(hours);
  });

  fastify.get<{
    Querystring: { limit?: string };
  }>('/attempts', { preHandler: adminAuthMiddleware }, async (request) => {
    const limit = parseInt(request.query.limit ?? '50', 10);
    return analyticsService.getRecentAttempts(limit);
  });

  fastify.get<{
    Params: { sessionId: string };
  }>('/sessions/:sessionId', { preHandler: adminAuthMiddleware }, async (request, reply) => {
    const session = await analyticsService.getSessionDetails(request.params.sessionId);

    if (!session) {
      return reply.status(404).send({ error: 'Сесію не знайдено' });
    }

    return session;
  });

  fastify.get('/status', { preHandler: adminAuthMiddleware }, async () => {
    const stats = await cleanupService.getStats();

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      wsClients: wsService.getClientCount(),
      database: stats,
      retention: '24 години',
    };
  });

  fastify.post('/cleanup', { preHandler: adminAuthMiddleware }, async () => {
    const deleted = await cleanupService.cleanup();
    return {
      success: true,
      deletedRecords: deleted,
    };
  });
}
