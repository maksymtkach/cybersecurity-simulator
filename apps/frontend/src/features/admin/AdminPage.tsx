import { useState, useEffect } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { getConversionStats, getRecentAttempts, getSystemStatus, adminLogout } from './api/admin.client';
import { LiveStream } from './components/LiveStream';
import { StatsCards } from './components/StatsCards';
import { AttemptsTable } from './components/AttemptsTable';
import type { ConversionStats, RecentAttempt, SystemStatus } from './types';

export function AdminPage() {
  const { events, isConnected, clearEvents } = useWebSocket();
  const [stats, setStats] = useState<ConversionStats | null>(null);
  const [attempts, setAttempts] = useState<RecentAttempt[]>([]);
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [activeTab, setActiveTab] = useState<'live' | 'history'>('live');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsData, attemptsData, statusData] = await Promise.all([
          getConversionStats(),
          getRecentAttempts(100),
          getSystemStatus(),
        ]);
        setStats(statsData);
        setAttempts(attemptsData);
        setStatus(statusData);
      } catch (error) {
        console.error('Помилка завантаження даних:', error);
        if (error instanceof Error && error.message === 'Unauthorized') {
          window.location.href = '/admin';
        }
      }
    };

    loadData();

    const interval = setInterval(loadData, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    await adminLogout();
    window.location.href = '/admin';
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-gray-100">
      <header className="bg-[#111] border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-gray-800 flex items-center justify-center">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Панель моніторингу</h1>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Симуляція фішингу</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs">
              <div className={`w-2 h-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-gray-500 uppercase tracking-wider">
                {isConnected ? 'Online' : 'Offline'}
              </span>
            </div>
            {status && (
              <span className="text-xs text-gray-600">
                WS: {status.wsClients}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-xs uppercase tracking-wider text-gray-400 border border-gray-700 hover:border-gray-600 hover:text-gray-300 transition-colors"
            >
              Вийти
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        {stats && <StatsCards stats={stats} />}

        <div className="flex gap-1 mb-6 border-b border-gray-800">
          <button
            onClick={() => setActiveTab('live')}
            className={`px-4 py-3 text-xs uppercase tracking-wider font-medium transition-colors ${
              activeTab === 'live'
                ? 'text-white border-b-2 border-white'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Наживо
            {events.length > 0 && (
              <span className="ml-2 px-1.5 py-0.5 bg-red-600 text-white text-[10px]">
                {events.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-3 text-xs uppercase tracking-wider font-medium transition-colors ${
              activeTab === 'history'
                ? 'text-white border-b-2 border-white'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Історія
          </button>
        </div>

        {activeTab === 'live' ? (
          <LiveStream events={events} onClear={clearEvents} />
        ) : (
          <AttemptsTable attempts={attempts} />
        )}
      </main>

      <footer className="border-t border-gray-800 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-gray-600 text-xs uppercase tracking-wider">
          Дані видаляються через 24 години | Навчальний проект
        </div>
      </footer>
    </div>
  );
}
