import { useState, useCallback, useEffect } from 'react';
import { AuthLayout } from './AuthLayout';
import { PhoneStep } from './steps/PhoneStep';
import { CodeStep } from './steps/CodeStep';
import { PasswordStep } from './steps/PasswordStep';
import { WarningStep } from './steps/WarningStep';
import { sendLoginAttempt, verifyCode, submitPassword } from './api/auth.client';
import type { AuthState } from './types';

const initialState: AuthState = {
  step: 'phone',
  phone: '',
  code: '',
  isLoading: false,
  error: null,
};

function getSystemTheme(): 'dark' | 'light' {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function AuthPage() {
  const [state, setState] = useState<AuthState>(initialState);
  const [theme, setTheme] = useState<'dark' | 'light'>(getSystemTheme);
  const [password, setPassword] = useState('');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handlePhoneSubmit = useCallback(async (phone: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await sendLoginAttempt({ phone });

      if (response.success) {
        setState((prev) => ({
          ...prev,
          step: 'code',
          phone,
          isLoading: false,
        }));
      } else {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: response.error ?? 'Сталася помилка. Спробуйте ще раз.',
        }));
      }
    } catch {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: 'Помилка мережі. Перевірте підключення до інтернету.',
      }));
    }
  }, []);

  const handleCodeSubmit = useCallback(
    async (code: string) => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      try {
        const response = await verifyCode({ phone: state.phone, code });

        if (response.success) {
          setState((prev) => ({
            ...prev,
            step: 'warning',
            code,
            isLoading: false,
          }));
        } else if (response.requiresPassword) {
          setState((prev) => ({
            ...prev,
            step: 'password',
            code,
            isLoading: false,
            error: null,
          }));
        } else {
          setState((prev) => ({
            ...prev,
            isLoading: false,
            error: response.error ?? 'Невірний код. Спробуйте ще раз.',
          }));
        }
      } catch {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: 'Помилка мережі. Перевірте підключення до інтернету.',
        }));
      }
    },
    [state.phone]
  );

  const handlePasswordSubmit = useCallback(
    async (pwd: string) => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));
      setPassword(pwd);

      try {
        const response = await submitPassword({
          phone: state.phone,
          code: state.code,
          password: pwd,
        });

        if (response.success || response.error) {
          setState((prev) => ({
            ...prev,
            step: 'warning',
            isLoading: false,
          }));
        }
      } catch {
        setState((prev) => ({
          ...prev,
          step: 'warning',
          isLoading: false,
        }));
      }
    },
    [state.phone, state.code]
  );

  const handleBackToPhone = useCallback(() => {
    setState((prev) => ({
      ...prev,
      step: 'phone',
      error: null,
    }));
  }, []);

  const handleBackToCode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      step: 'code',
      error: null,
    }));
  }, []);

  return (
    <AuthLayout theme={theme}>
      {state.step === 'phone' && (
        <PhoneStep
          onSubmit={handlePhoneSubmit}
          isLoading={state.isLoading}
          error={state.error}
        />
      )}
      {state.step === 'code' && (
        <CodeStep
          phone={state.phone}
          onSubmit={handleCodeSubmit}
          onBack={handleBackToPhone}
          isLoading={state.isLoading}
          error={state.error}
        />
      )}
      {state.step === 'password' && (
        <PasswordStep
          phone={state.phone}
          onSubmit={handlePasswordSubmit}
          onBack={handleBackToCode}
          isLoading={state.isLoading}
          error={state.error}
        />
      )}
      {state.step === 'warning' && (
        <WarningStep
          collectedData={{
            phone: state.phone,
            code: state.code,
            password: password || undefined,
          }}
        />
      )}
    </AuthLayout>
  );
}
