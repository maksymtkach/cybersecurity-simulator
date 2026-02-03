import { useState, type FormEvent } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext';

interface CodeStepProps {
  phone: string;
  onSubmit: (code: string) => void;
  onBack: () => void;
  isLoading: boolean;
  error: string | null;
}

export function CodeStep({
  phone,
  onSubmit,
  onBack,
  isLoading,
  error,
}: CodeStepProps) {
  const { t } = useLanguage();
  const [code, setCode] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      onSubmit(code.trim());
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-center mb-8">
        <svg viewBox="0 0 120 120" className="w-[160px] h-[160px]">
          <defs>
            <linearGradient id="telegramGrad2" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#37aee2" />
              <stop offset="100%" stopColor="#1e96c8" />
            </linearGradient>
          </defs>
          <circle fill="url(#telegramGrad2)" cx="60" cy="60" r="60" />
          <path
            d="M23.775 58.77a3278.85 3278.85 0 0 1 39.27-16.223c18.698-7.454 21.3-8.542 23.828-8.58a4.995 4.995 0 0 1 2.977 1.103c1.058.9 1.38 1.47 1.47 1.972.083.503.075 2.07-.015 2.963-1.013 10.207-4.86 33.78-7.088 45.225-.945 4.837-2.805 6.457-4.605 6.615-3.907.345-6.877-2.475-10.664-4.86-5.925-3.728-7.905-5.1-13.65-8.737-6.653-4.2-3.916-5.663-.128-9.436.99-.982 17.415-15.974 17.662-17.34.21-1.2.286-1.357-.254-1.897-.548-.54-1.2-.473-1.62-.383-.6.128-9.645 5.85-27.15 17.176-2.685 1.777-5.115 2.64-7.298 2.595-2.4-.053-7.027-1.305-10.462-2.378-4.223-1.32-7.575-2.01-7.275-4.245.15-1.163 1.814-2.355 5.002-3.57Z"
            fill="#FFF"
          />
        </svg>
      </div>

      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-3">
          <h1
            className="text-[32px] font-medium"
            style={{ color: 'var(--text-primary)' }}
          >
            {phone}
          </h1>
          <button
            type="button"
            onClick={onBack}
            disabled={isLoading}
            className="transition-opacity hover:opacity-70 disabled:opacity-50 p-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        </div>
        <p
          className="text-[16px] leading-[22px]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.codeSent} <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{t.telegram}</span>
          <br />
          {t.onOtherDevice}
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
            {t.code}
          </span>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full rounded-xl px-4 h-[54px] text-[17px] transition-all outline-none"
            style={{
              backgroundColor: 'var(--bg-input)',
              border: `2px solid ${isFocused ? '#3390ec' : 'var(--border-color)'}`,
              color: 'var(--text-primary)',
            }}
            maxLength={5}
            autoComplete="one-time-code"
            autoFocus
            disabled={isLoading}
          />
          {error && (
            <p className="text-red-500 text-[13px] mt-2 text-center">{error}</p>
          )}
        </div>

        {isLoading && (
          <div className="flex justify-center">
            <LoadingSpinner />
          </div>
        )}
      </form>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin w-6 h-6"
      style={{ color: '#3390ec' }}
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
