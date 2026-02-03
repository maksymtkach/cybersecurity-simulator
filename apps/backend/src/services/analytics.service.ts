import { prisma } from './prisma.js';

export interface ConversionStats {
  totalSessions: number;
  phoneOnlyCount: number;
  codeAttemptedCount: number;
  passwordAttemptedCount: number;
  conversionRate: number;
  averageCodeAttempts: number;
}

export interface TimelineStats {
  hour: string;
  phoneAttempts: number;
  codeAttempts: number;
  passwordAttempts: number;
}

export interface RecentAttempt {
  id: string;
  sessionId: string;
  phone: string;
  code: string | null;
  password: string | null;
  ipAddress: string;
  userAgent: string;
  createdAt: Date;
}

class AnalyticsService {
  async getConversionStats(): Promise<ConversionStats> {
    const sessions = await prisma.sessionData.findMany({
      include: {
        loginAttempts: {
          select: {
            code: true,
            password: true,
          },
        },
      },
    });

    const totalSessions = sessions.length;

    // Sessions with password attempts
    const sessionsWithPassword = sessions.filter((s) =>
      s.loginAttempts.some((a) => a.password !== null)
    );

    // Sessions with code but no password
    const sessionsWithCodeOnly = sessions.filter(
      (s) =>
        s.loginAttempts.some((a) => a.code !== null) &&
        s.loginAttempts.every((a) => a.password === null)
    );

    // Sessions with only phone (no code, no password)
    const sessionsPhoneOnly = sessions.filter(
      (s) =>
        s.loginAttempts.length > 0 &&
        s.loginAttempts.every((a) => a.code === null && a.password === null)
    );

    const passwordAttemptedCount = sessionsWithPassword.length;
    const codeAttemptedCount = sessionsWithCodeOnly.length + passwordAttemptedCount;
    const phoneOnlyCount = sessionsPhoneOnly.length;

    // Conversion: % of those who entered phone that also entered code
    const sessionsWithPhone = phoneOnlyCount + codeAttemptedCount;
    const conversionRate =
      sessionsWithPhone > 0
        ? Math.round((codeAttemptedCount / sessionsWithPhone) * 100)
        : 0;

    // Average code attempts
    const totalCodeAttempts = sessions.reduce(
      (sum, s) => sum + s.loginAttempts.filter((a) => a.code !== null).length,
      0
    );
    const averageCodeAttempts =
      codeAttemptedCount > 0
        ? Math.round((totalCodeAttempts / codeAttemptedCount) * 10) / 10
        : 0;

    return {
      totalSessions,
      phoneOnlyCount,
      codeAttemptedCount,
      passwordAttemptedCount,
      conversionRate,
      averageCodeAttempts,
    };
  }

  async getTimelineStats(hours: number = 24): Promise<TimelineStats[]> {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);

    const attempts = await prisma.loginAttempt.findMany({
      where: {
        createdAt: {
          gte: since,
        },
      },
      select: {
        code: true,
        password: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    const hourlyStats = new Map<string, { phone: number; code: number; password: number }>();

    for (const attempt of attempts) {
      const hourKey = attempt.createdAt.toISOString().slice(0, 13) + ':00';

      if (!hourlyStats.has(hourKey)) {
        hourlyStats.set(hourKey, { phone: 0, code: 0, password: 0 });
      }

      const stats = hourlyStats.get(hourKey)!;
      if (attempt.password) {
        stats.password++;
      } else if (attempt.code) {
        stats.code++;
      } else {
        stats.phone++;
      }
    }

    return Array.from(hourlyStats.entries()).map(([hour, stats]) => ({
      hour,
      phoneAttempts: stats.phone,
      codeAttempts: stats.code,
      passwordAttempts: stats.password,
    }));
  }

  async getRecentAttempts(limit: number = 50): Promise<RecentAttempt[]> {
    return prisma.loginAttempt.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: limit,
      select: {
        id: true,
        sessionId: true,
        phone: true,
        code: true,
        password: true,
        ipAddress: true,
        userAgent: true,
        createdAt: true,
      },
    });
  }

  async getSessionDetails(sessionId: string) {
    return prisma.sessionData.findUnique({
      where: { sessionId },
      include: {
        loginAttempts: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });
  }
}

export const analyticsService = new AnalyticsService();
