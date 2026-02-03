export interface LiveEvent {
  type: 'phone_attempt' | 'code_attempt' | 'password_attempt' | 'connected';
  timestamp: string;
  data: {
    sessionId?: string;
    phone?: string;
    code?: string;
    password?: string;
    ipAddress?: string;
    userAgent?: string;
    message?: string;
  };
}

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
  createdAt: string;
}

export interface SystemStatus {
  status: string;
  timestamp: string;
  wsClients: number;
  database: {
    totalSessions: number;
    totalAttempts: number;
    oldestRecord: string | null;
  };
  retention: string;
}
