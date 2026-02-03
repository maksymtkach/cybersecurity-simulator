import type { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
  theme: 'dark' | 'light';
}

export function AuthLayout({ children, theme }: AuthLayoutProps) {
  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 ${theme === 'light' ? 'light-theme' : ''}`}
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="w-full max-w-[360px]">
        {children}
      </div>
    </div>
  );
}
