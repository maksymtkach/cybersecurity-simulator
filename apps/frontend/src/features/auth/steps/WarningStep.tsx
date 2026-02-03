import { useEffect, useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext';

interface WarningStepProps {
  collectedData: {
    phone: string;
    code: string;
    password?: string;
  };
}

const SECURITY_PAGE_URL = '/security-info';

export function WarningStep({ collectedData }: WarningStepProps) {
  const { t } = useLanguage();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (countdown === 0) {
      window.location.href = SECURITY_PAGE_URL;
    }
  }, [countdown]);

  return (
    <div className="animate-fade-in">
      <div className="flex justify-center mb-6">
        <div className="w-[80px] h-[80px] rounded-full bg-red-500/20 flex items-center justify-center">
          <svg
            className="w-[40px] h-[40px] text-red-500"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
          </svg>
        </div>
      </div>

      <div className="text-center mb-4">
        <h1 className="text-[22px] font-bold text-red-500 mb-2">
          {t.securityWarning}
        </h1>
        <p className="text-[14px] text-red-400 mb-2">
          {t.youJustShared}
        </p>
        <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
          {t.thisWasSimulation}
        </p>
      </div>

      <div
        className="rounded-lg p-3 mb-4"
        style={{
          backgroundColor: 'var(--bg-input)',
          border: '1px solid var(--border-color)',
        }}
      >
        <p className="text-[12px] mb-2" style={{ color: 'var(--text-secondary)' }}>
          {t.collectedData}
        </p>
        <div className="space-y-1 text-[12px]">
          <DataRow label={t.phone} value={collectedData.phone} />
          <DataRow label={t.code} value={collectedData.code} />
          {collectedData.password && (
            <DataRow label={t.password} value={collectedData.password} />
          )}
        </div>
      </div>

      <div className="text-center">
        <p className="text-[13px] mb-2" style={{ color: 'var(--text-secondary)' }}>
          {countdown > 0
            ? `${t.redirectingIn} ${countdown} ${t.seconds}`
            : t.redirecting}
        </p>
        <button
          onClick={() => (window.location.href = SECURITY_PAGE_URL)}
          className="text-[13px] underline"
          style={{ color: 'var(--accent-blue)' }}
        >
          {t.goNow}
        </button>
      </div>
    </div>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span style={{ color: 'var(--text-secondary)' }}>{label}:</span>
      <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
        {value}
      </span>
    </div>
  );
}
