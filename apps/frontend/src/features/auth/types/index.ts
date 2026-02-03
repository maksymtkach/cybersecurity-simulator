export type AuthStep = 'phone' | 'code' | 'password' | 'warning';

export interface PhoneFormData {
  phone: string;
}

export interface CodeFormData {
  phone: string;
  code: string;
}

export interface PasswordFormData {
  phone: string;
  code: string;
  password: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  requiresPassword?: boolean;
}

export interface AuthState {
  step: AuthStep;
  phone: string;
  code: string;
  isLoading: boolean;
  error: string | null;
}
