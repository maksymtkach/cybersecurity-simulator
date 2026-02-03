import type { ConversionStats, TimelineStats, RecentAttempt, SystemStatus } from '../types';

const API_BASE = '/api/admin';

export async function adminLogin(username: string, password: string): Promise<{ success: boolean; error?: string }> {
  const response = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();
  return data;
}

export async function adminLogout(): Promise<void> {
  await fetch(`${API_BASE}/logout`, {
    method: 'POST',
    credentials: 'include',
  });
}

export async function checkAuthStatus(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/auth/status`, {
      credentials: 'include',
    });
    const data = await response.json();
    return data.authenticated === true;
  } catch {
    return false;
  }
}

export async function getConversionStats(): Promise<ConversionStats> {
  const response = await fetch(`${API_BASE}/stats/conversion`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('Unauthorized');
  return response.json() as Promise<ConversionStats>;
}

export async function getTimelineStats(hours: number = 24): Promise<TimelineStats[]> {
  const response = await fetch(`${API_BASE}/stats/timeline?hours=${hours}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('Unauthorized');
  return response.json() as Promise<TimelineStats[]>;
}

export async function getRecentAttempts(limit: number = 50): Promise<RecentAttempt[]> {
  const response = await fetch(`${API_BASE}/attempts?limit=${limit}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('Unauthorized');
  return response.json() as Promise<RecentAttempt[]>;
}

export async function getSystemStatus(): Promise<SystemStatus> {
  const response = await fetch(`${API_BASE}/status`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('Unauthorized');
  return response.json() as Promise<SystemStatus>;
}

export async function triggerCleanup(): Promise<{ success: boolean; deletedRecords: number }> {
  const response = await fetch(`${API_BASE}/cleanup`, {
    method: 'POST',
    credentials: 'include',
  });
  if (!response.ok) throw new Error('Unauthorized');
  return response.json() as Promise<{ success: boolean; deletedRecords: number }>;
}
