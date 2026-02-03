import { useEffect, useRef, useState, useCallback } from 'react';
import type { LiveEvent } from '../types';

const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
const wsHost = import.meta.env.DEV
  ? `${window.location.hostname}:3001`
  : window.location.host;
const WS_URL = `${wsProtocol}//${wsHost}/api/admin/live`;
const RECONNECT_DELAY = 3000;

export function useWebSocket() {
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [authError, setAuthError] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<number | null>(null);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;
    if (authError) return;

    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      setIsConnected(true);
      setAuthError(false);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as LiveEvent;
        setEvents((prev) => [data, ...prev].slice(0, 100));
      } catch {
        // ignore parse errors
      }
    };

    ws.onclose = (event) => {
      setIsConnected(false);
      wsRef.current = null;

      if (event.code === 4001) {
        setAuthError(true);
        window.location.href = '/admin';
        return;
      }

      reconnectTimeoutRef.current = window.setTimeout(() => {
        connect();
      }, RECONNECT_DELAY);
    };

    ws.onerror = () => {};

    wsRef.current = ws;
  }, [authError]);

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  const clearEvents = useCallback(() => {
    setEvents([]);
  }, []);

  return { events, isConnected, clearEvents };
}
