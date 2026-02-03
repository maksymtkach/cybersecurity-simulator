import { z } from 'zod';

export const PhoneRequestSchema = z.object({
  phone: z.string().min(1, 'Номер телефону обов\'язковий'),
});

export const CodeRequestSchema = z.object({
  phone: z.string().min(1, 'Номер телефону обов\'язковий'),
  code: z.string().min(1, 'Код обов\'язковий'),
});

export const PasswordRequestSchema = z.object({
  phone: z.string().min(1, 'Номер телефону обов\'язковий'),
  code: z.string().min(1, 'Код обов\'язковий'),
  password: z.string().min(1, 'Пароль обов\'язковий'),
});

export type PhoneRequest = z.infer<typeof PhoneRequestSchema>;
export type CodeRequest = z.infer<typeof CodeRequestSchema>;
export type PasswordRequest = z.infer<typeof PasswordRequestSchema>;

export interface SessionInfo {
  sessionId: string;
  ipAddress: string;
  userAgent: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  requiresPassword?: boolean;
}
