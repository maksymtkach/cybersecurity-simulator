import { useState } from 'react';
import type { RecentAttempt } from '../types';

interface AttemptsTableProps {
  attempts: RecentAttempt[];
}

export function AttemptsTable({ attempts }: AttemptsTableProps) {
  if (attempts.length === 0) {
    return (
      <div className="bg-[#111] border border-gray-800 p-12 text-center">
        <p className="text-gray-500 text-sm uppercase tracking-wider">Даних немає</p>
      </div>
    );
  }

  return (
    <div className="bg-[#111] border border-gray-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left p-4 text-gray-500 text-xs font-medium uppercase tracking-wider">Час</th>
              <th className="text-left p-4 text-gray-500 text-xs font-medium uppercase tracking-wider">Телефон</th>
              <th className="text-left p-4 text-gray-500 text-xs font-medium uppercase tracking-wider">Код</th>
              <th className="text-left p-4 text-gray-500 text-xs font-medium uppercase tracking-wider">Пароль</th>
              <th className="text-left p-4 text-gray-500 text-xs font-medium uppercase tracking-wider">IP</th>
              <th className="text-left p-4 text-gray-500 text-xs font-medium uppercase tracking-wider">Сесія</th>
            </tr>
          </thead>
          <tbody>
            {attempts.map((attempt) => (
              <AttemptRow key={attempt.id} attempt={attempt} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AttemptRow({ attempt }: { attempt: RecentAttempt }) {
  const [copied, setCopied] = useState(false);

  const copySessionId = async () => {
    await navigator.clipboard.writeText(attempt.sessionId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <tr className="border-t border-gray-800/50 hover:bg-gray-900/30 transition-colors">
      <td className="p-4 text-xs text-gray-400 font-mono">
        {formatDate(attempt.createdAt)}
      </td>
      <td className="p-4 font-mono tracking-wider">{attempt.phone}</td>
      <td className="p-4">
        {attempt.code ? (
          <span className="text-xs font-mono px-2 py-1 bg-red-950 text-red-400 border border-red-900">
            {attempt.code}
          </span>
        ) : (
          <span className="text-gray-700">—</span>
        )}
      </td>
      <td className="p-4">
        {attempt.password ? (
          <span className="text-xs font-mono px-2 py-1 bg-purple-950 text-purple-400 border border-purple-900">
            {attempt.password}
          </span>
        ) : (
          <span className="text-gray-700">—</span>
        )}
      </td>
      <td className="p-4 text-xs text-gray-500 font-mono">
        {attempt.ipAddress}
      </td>
      <td className="p-4">
        <button
          onClick={copySessionId}
          className="text-xs font-mono text-gray-600 hover:text-gray-400 transition-colors flex items-center gap-1"
          title="Копіювати"
        >
          {copied ? (
            <span className="text-green-500">OK</span>
          ) : (
            <>
              <span>{attempt.sessionId}</span>
              <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </>
          )}
        </button>
      </td>
    </tr>
  );
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
