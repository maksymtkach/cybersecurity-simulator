import { useState, type FormEvent } from 'react';
import { adminLogin } from './api/admin.client';

interface AdminLoginProps {
  onLogin: () => void;
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const result = await adminLogin(username, password);

      if (result.success) {
        onLogin();
      } else {
        setError(result.error ?? 'Невірний логін або пароль');
      }
    } catch {
      setError('Помилка підключення до сервера');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-sm">
        <div className="bg-[#111] border border-gray-800 p-6 sm:p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gray-800 flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-semibold text-gray-100 tracking-tight">Авторизація</h1>
                <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Панель моніторингу</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="username"
                className="block text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider mb-2"
              >
                Логін
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#0d0d0d] border border-gray-800 px-3 py-2.5 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-gray-600 transition-colors font-mono"
                placeholder="admin"
                autoComplete="username"
                autoFocus
                disabled={isLoading}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider mb-2"
              >
                Пароль
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0d0d0d] border border-gray-800 px-3 py-2.5 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-gray-600 transition-colors font-mono"
                placeholder="••••••••"
                autoComplete="current-password"
                disabled={isLoading}
              />
            </div>

            {error && (
              <div className="bg-red-950 border border-red-900 p-3 text-red-400 text-xs">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={!username || !password || isLoading}
              className="w-full bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:text-gray-600 disabled:cursor-not-allowed text-gray-100 text-xs uppercase tracking-wider font-medium py-3 px-4 transition-colors"
            >
              {isLoading ? 'Авторизація...' : 'Увійти'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-gray-800">
            <p className="text-gray-600 text-[10px] sm:text-xs uppercase tracking-wider text-center">
              Симуляція фішингу
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
