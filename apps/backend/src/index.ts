import Fastify from 'fastify';
import cors from '@fastify/cors';
import cookie from '@fastify/cookie';
import websocket from '@fastify/websocket';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import https from 'https';
import { authRoutes } from './routes/auth.routes.js';
import { adminRoutes } from './routes/admin.routes.js';
import { sessionMiddleware } from './middleware/session.middleware.js';
import { cleanupService } from './services/cleanup.service.js';

const PORT = parseInt(process.env.PORT ?? '3001', 10);
const HOST = '0.0.0.0';
const USE_HTTPS = process.env.USE_HTTPS === 'true';
const CERT_PATH = resolve(process.cwd(), '../../certs/cert.pem');
const KEY_PATH = resolve(process.cwd(), '../../certs/key.pem');

async function bootstrap() {
  let httpsServer: https.Server | undefined;
  let isHttps = false;

  if (USE_HTTPS && existsSync(CERT_PATH) && existsSync(KEY_PATH)) {
    httpsServer = https.createServer({
      key: readFileSync(KEY_PATH),
      cert: readFileSync(CERT_PATH),
    });
    isHttps = true;
    console.log('HTTPS увімкнено');
  } else if (USE_HTTPS) {
    console.warn('SSL сертифікати не знайдено. Запустіть: npm run ssl:generate');
  }

  const fastify = Fastify({
    logger: {
      level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
      transport:
        process.env.NODE_ENV !== 'production'
          ? {
              target: 'pino-pretty',
              options: {
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname',
              },
            }
          : undefined,
    },
    trustProxy: true,
    serverFactory: isHttps && httpsServer
      ? (handler) => {
          httpsServer!.on('request', handler);
          return httpsServer!;
        }
      : undefined,
  });

  await fastify.register(cors, {
    origin: process.env.NODE_ENV === 'production'
      ? false
      : [
          'http://localhost:5173',
          'http://127.0.0.1:5173',
          'https://localhost:5173',
          'https://127.0.0.1:5173',
        ],
    credentials: true,
  });

  await fastify.register(cookie, {
    secret: process.env.SESSION_SECRET ?? 'default-secret-change-in-production',
    parseOptions: {},
  });

  await fastify.register(websocket);

  fastify.addHook('preHandler', async (request, reply) => {
    if (request.url.startsWith('/api/admin') || request.url === '/health') {
      return;
    }
    await sessionMiddleware(request, reply);
  });

  await fastify.register(authRoutes, { prefix: '/api/auth' });
  await fastify.register(adminRoutes, { prefix: '/api/admin' });

  fastify.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  cleanupService.start();

  const shutdown = async () => {
    console.log('Завершення роботи...');
    cleanupService.stop();
    await fastify.close();
    process.exit(0);
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  const protocol = isHttps ? 'https' : 'http';

  try {
    await fastify.listen({ port: PORT, host: HOST });
    console.log(`\nСервер запущено: ${protocol}://${HOST}:${PORT}`);
    console.log(`Адмін-панель: ${protocol}://localhost:${PORT}/api/admin`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

bootstrap();
