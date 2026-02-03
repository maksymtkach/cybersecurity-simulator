import type { FastifyRequest, FastifyReply } from 'fastify';
import { sessionService } from '../services/session.service.js';

const SESSION_COOKIE_NAME = 'session_id';
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

export function extractIpAddress(request: FastifyRequest): string {
  const forwardedFor = request.headers['x-forwarded-for'];

  if (typeof forwardedFor === 'string') {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }

  if (Array.isArray(forwardedFor) && forwardedFor[0]) {
    return forwardedFor[0].split(',')[0]?.trim() ?? request.ip;
  }

  return request.ip;
}

export async function sessionMiddleware(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  // Access cookies via the unsafeCookies property or the cookies object
  const cookies = (request as FastifyRequest & { cookies?: Record<string, string> }).cookies ?? {};
  const existingSessionId = cookies[SESSION_COOKIE_NAME];

  const sessionId = await sessionService.getOrCreateSession(existingSessionId);

  if (sessionId !== existingSessionId) {
    // Use the setCookie method from @fastify/cookie
    (reply as FastifyReply & { setCookie: (name: string, value: string, options: Record<string, unknown>) => void }).setCookie(SESSION_COOKIE_NAME, sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: COOKIE_MAX_AGE,
      path: '/',
    });
  }

  request.sessionId = sessionId;
  request.clientIp = extractIpAddress(request);
}

declare module 'fastify' {
  interface FastifyRequest {
    sessionId: string;
    clientIp: string;
  }
}
