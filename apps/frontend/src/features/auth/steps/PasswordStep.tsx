import { useState, type FormEvent } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext';

interface PasswordStepProps {
  phone: string;
  onSubmit: (password: string) => void;
  onBack: () => void;
  isLoading: boolean;
  error: string | null;
}

export function PasswordStep({
  phone: _phone,
  onSubmit,
  onBack,
  isLoading,
  error,
}: PasswordStepProps) {
  const { t } = useLanguage();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.trim()) {
      onSubmit(password.trim());
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-center mb-8">
        <div className="w-[160px] h-[160px] rounded-full flex items-center justify-center bg-[#3390ec]">
          <svg
            className="w-[80px] h-[80px] text-white"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
          </svg>
        </div>
      </div>

      <div className="text-center mb-8">
        <h1
          className="text-[32px] font-medium mb-3"
          style={{ color: 'var(--text-primary)' }}
        >
          {t.enterPassword}
        </h1>
        <p
          className="text-[16px] leading-[22px]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.passwordProtected}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="relative mb-6">
          <span
            className="absolute -top-2.5 left-3 px-1 text-[13px] z-10 transition-colors"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: isFocused ? '#3390ec' : 'var(--text-secondary)',
            }}
          >
            {t.password}
          </span>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={t.passwordPlaceholder}
            className="w-full rounded-xl px-4 pr-12 h-[54px] text-[17px] transition-all outline-none"
            style={{
              backgroundColor: 'var(--bg-input)',
              border: `2px solid ${isFocused ? '#3390ec' : 'var(--border-color)'}`,
              color: 'var(--text-primary)',
            }}
            autoComplete="current-password"
            autoFocus
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70 p-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            {showPassword ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
          {error && (
            <p className="text-red-500 text-[13px] mt-2 text-center">{error}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={!password.trim() || isLoading}
          className="w-full h-[54px] rounded-xl text-[15px] font-medium uppercase tracking-wide transition-all disabled:opacity-50"
          style={{
            backgroundColor: '#3390ec',
            color: '#fff',
          }}
        >
          {isLoading ? <LoadingSpinner /> : t.submit}
        </button>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={onBack}
            disabled={isLoading}
            className="text-[15px] font-medium uppercase tracking-wide py-2 transition-opacity hover:opacity-70 disabled:opacity-50"
            style={{ color: '#3390ec', background: 'none', border: 'none' }}
          >
            {t.forgotPassword}
          </button>
        </div>
      </form>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin w-6 h-6 mx-auto"
      style={{ color: '#fff' }}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}
