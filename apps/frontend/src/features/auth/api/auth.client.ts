import type { ApiResponse, PhoneFormData, CodeFormData, PasswordFormData } from '../types';

const API_BASE = '/api/auth';

async function request<T>(
  endpoint: string,
  data: unknown
): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(data),
  });

  const result = (await response.json()) as ApiResponse<T>;
  return result;
}

export async function sendLoginAttempt(
  data: PhoneFormData
): Promise<ApiResponse> {
  return request('/phone', data);
}

export async function verifyCode(data: CodeFormData): Promise<ApiResponse> {
  return request('/code', data);
}

export async function submitPassword(data: PasswordFormData): Promise<ApiResponse> {
  return request('/password', data);
}
