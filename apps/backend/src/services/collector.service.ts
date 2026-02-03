import { prisma } from './prisma.js';
import type { SessionInfo } from '../types/index.js';

export interface PhoneAttemptData {
  phone: string;
}

export interface CodeAttemptData {
  phone: string;
  code: string;
}

export interface PasswordAttemptData {
  phone: string;
  code: string;
  password: string;
}

export class CollectorService {
  async recordPhoneAttempt(
    data: PhoneAttemptData,
    sessionInfo: SessionInfo
  ): Promise<void> {
    await prisma.loginAttempt.create({
      data: {
        sessionId: sessionInfo.sessionId,
        phone: data.phone,
        ipAddress: sessionInfo.ipAddress,
        userAgent: sessionInfo.userAgent,
      },
    });
  }

  async recordCodeAttempt(
    data: CodeAttemptData,
    sessionInfo: SessionInfo
  ): Promise<void> {
    await prisma.loginAttempt.create({
      data: {
        sessionId: sessionInfo.sessionId,
        phone: data.phone,
        code: data.code,
        ipAddress: sessionInfo.ipAddress,
        userAgent: sessionInfo.userAgent,
      },
    });
  }

  async recordPasswordAttempt(
    data: PasswordAttemptData,
    sessionInfo: SessionInfo
  ): Promise<void> {
    await prisma.loginAttempt.create({
      data: {
        sessionId: sessionInfo.sessionId,
        phone: data.phone,
        code: data.code,
        password: data.password,
        ipAddress: sessionInfo.ipAddress,
        userAgent: sessionInfo.userAgent,
      },
    });
  }

  async getAttemptsBySession(sessionId: string) {
    return prisma.loginAttempt.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'desc' },
    });
  }
}

export const collectorService = new CollectorService();
