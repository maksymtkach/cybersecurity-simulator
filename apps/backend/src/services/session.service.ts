import { prisma } from './prisma.js';
import { v4 as uuidv4 } from 'uuid';

export class SessionService {
  async getOrCreateSession(existingSessionId?: string): Promise<string> {
    if (existingSessionId) {
      const session = await prisma.sessionData.findUnique({
        where: { sessionId: existingSessionId },
      });

      if (session) {
        await prisma.sessionData.update({
          where: { sessionId: existingSessionId },
          data: { lastSeenAt: new Date() },
        });
        return existingSessionId;
      }
    }

    const newSession = await prisma.sessionData.create({
      data: {
        sessionId: uuidv4(),
      },
    });

    return newSession.sessionId;
  }

  async updateLastSeen(sessionId: string): Promise<void> {
    await prisma.sessionData.update({
      where: { sessionId },
      data: { lastSeenAt: new Date() },
    });
  }
}

export const sessionService = new SessionService();
