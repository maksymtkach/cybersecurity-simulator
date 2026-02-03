import { useState } from 'react';
import type { LiveEvent } from '../types';

interface LiveStreamProps {
  events: LiveEvent[];
  onClear: () => void;
}

export function LiveStream({ events, onClear }: LiveStreamProps) {
  if (events.length === 0) {
    return (
      <div className="bg-[#111] border border-gray-800 p-12 text-center">
        <p className="text-gray-500 text-sm uppercase tracking-wider">Очікування активності</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-gray-500 text-xs uppercase tracking-wider">
          {events.length} подій
        </p>
        <button
          onClick={onClear}
          className="text-xs text-gray-500 hover:text-gray-300 uppercase tracking-wider transition-colors"
        >
          Очистити
        </button>
      </div>

      <div className="space-y-1 max-h-[600px] overflow-y-auto">
        {events.map((event, index) => (
          <EventCard key={`${event.timestamp}-${index}`} event={event} />
        ))}
      </div>
    </div>
  );
}

function EventCard({ event }: { event: LiveEvent }) {
  const [copied, setCopied] = useState(false);
  const isCodeAttempt = event.type === 'code_attempt';
  const isPasswordAttempt = event.type === 'password_attempt';
  const isConnected = event.type === 'connected';

  const copySessionId = async () => {
    if (event.data.sessionId) {
      await navigator.clipboard.writeText(event.data.sessionId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isConnected) {
    return (
      <div className="bg-[#111] border-l-2 border-gray-700 p-3 flex justify-between items-center">
        <span className="text-gray-500 text-xs uppercase tracking-wider">Підключення</span>
        <span className="text-gray-600 text-xs font-mono">
          {new Date(event.timestamp).toLocaleTimeString()}
        </span>
      </div>
    );
  }

  const getBorderColor = () => {
    if (isPasswordAttempt) return 'border-purple-600';
    if (isCodeAttempt) return 'border-red-600';
    return 'border-yellow-600';
  };

  const getTypeLabel = () => {
    if (isPasswordAttempt) return 'PWD';
    if (isCodeAttempt) return 'CODE';
    return 'PHONE';
  };

  return (
    <div className={`bg-[#111] border-l-2 ${getBorderColor()} p-4`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-mono px-1.5 py-0.5 bg-gray-800 text-gray-400">
              {getTypeLabel()}
            </span>
            <span className="font-mono text-lg tracking-wider">{event.data.phone}</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {isCodeAttempt && (
              <DataBadge label="Код" value={event.data.code} variant="red" />
            )}
            {isPasswordAttempt && (
              <>
                <DataBadge label="Код" value={event.data.code} variant="red" />
                <DataBadge label="Пароль" value={event.data.password} variant="purple" />
              </>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="font-mono">{event.data.ipAddress}</span>
            <span>{parseUserAgent(event.data.userAgent ?? '')}</span>
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-gray-600 text-xs font-mono mb-2">
            {new Date(event.timestamp).toLocaleTimeString()}
          </p>
          <button
            onClick={copySessionId}
            className="text-[10px] font-mono text-gray-600 hover:text-gray-400 transition-colors flex items-center gap-1"
            title="Копіювати ID сесії"
          >
            {copied ? (
              <span className="text-green-500">Скопійовано</span>
            ) : (
              <>
                <span>{event.data.sessionId}</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function DataBadge({ label, value, variant }: { label: string; value?: string; variant: 'red' | 'purple' }) {
  if (!value) return null;
  const colors = variant === 'red'
    ? 'bg-red-950 text-red-400 border-red-900'
    : 'bg-purple-950 text-purple-400 border-purple-900';

  return (
    <span className={`text-xs font-mono px-2 py-1 border ${colors}`}>
      {label}: {value}
    </span>
  );
}

function parseUserAgent(ua: string): string {
  if (ua.includes('Chrome')) return 'Chrome';
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('Safari')) return 'Safari';
  if (ua.includes('Edge')) return 'Edge';
  return 'Unknown';
}
