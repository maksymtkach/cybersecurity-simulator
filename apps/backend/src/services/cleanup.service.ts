import { prisma } from './prisma.js';

const CLEANUP_INTERVAL_MS = 60 * 60 * 1000; // Перевірка кожну годину
const DATA_RETENTION_HOURS = 24;

export class CleanupService {
  private intervalId: NodeJS.Timeout | null = null;

  start(): void {
    console.log(`[Cleanup] Starting automatic cleanup service (retention: ${DATA_RETENTION_HOURS}h)`);

    // Запускаємо очищення при старті
    this.cleanup();

    // Запускаємо періодичне очищення
    this.intervalId = setInterval(() => {
      this.cleanup();
    }, CLEANUP_INTERVAL_MS);
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      console.log('[Cleanup] Stopped cleanup service');
    }
  }

  async cleanup(): Promise<number> {
    const cutoffDate = new Date(Date.now() - DATA_RETENTION_HOURS * 60 * 60 * 1000);

    try {
      // Видаляємо старі спроби входу
      const deletedAttempts = await prisma.loginAttempt.deleteMany({
        where: {
          createdAt: {
            lt: cutoffDate,
          },
        },
      });

      // Видаляємо сесії без спроб (orphaned sessions)
      const deletedSessions = await prisma.sessionData.deleteMany({
        where: {
          lastSeenAt: {
            lt: cutoffDate,
          },
          loginAttempts: {
            none: {},
          },
        },
      });

      if (deletedAttempts.count > 0 || deletedSessions.count > 0) {
        console.log(
          `[Cleanup] Deleted ${deletedAttempts.count} attempts, ${deletedSessions.count} sessions older than ${DATA_RETENTION_HOURS}h`
        );
      }

      return deletedAttempts.count;
    } catch (error) {
      console.error('[Cleanup] Error during cleanup:', error);
      return 0;
    }
  }

  async getStats(): Promise<{
    totalSessions: number;
    totalAttempts: number;
    oldestRecord: Date | null;
  }> {
    const [totalSessions, totalAttempts, oldestAttempt] = await Promise.all([
      prisma.sessionData.count(),
      prisma.loginAttempt.count(),
      prisma.loginAttempt.findFirst({
        orderBy: { createdAt: 'asc' },
        select: { createdAt: true },
      }),
    ]);

    return {
      totalSessions,
      totalAttempts,
      oldestRecord: oldestAttempt?.createdAt ?? null,
    };
  }
}

export const cleanupService = new CleanupService();
