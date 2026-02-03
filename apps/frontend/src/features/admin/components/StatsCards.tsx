import type { ConversionStats } from '../types';

interface StatsCardsProps {
  stats: ConversionStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      <StatCard
        label="Сесій"
        value={stats.totalSessions}
      />
      <StatCard
        label="Телефон"
        value={stats.phoneOnlyCount}
        sublabel="тільки"
      />
      <StatCard
        label="Код"
        value={stats.codeAttemptedCount}
        sublabel="введено"
        highlight
      />
      <StatCard
        label="2FA"
        value={stats.passwordAttemptedCount}
        sublabel="пароль"
        highlight
      />
      <StatCard
        label="Конверсія"
        value={`${stats.conversionRate}%`}
      />
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  highlight?: boolean;
}

function StatCard({ label, value, sublabel, highlight }: StatCardProps) {
  return (
    <div className={`bg-[#111] border ${highlight ? 'border-red-900/50' : 'border-gray-800'} p-4`}>
      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
        {sublabel && <span className="text-[10px] text-gray-600">{sublabel}</span>}
      </div>
      <p className={`text-2xl font-light tracking-tight ${highlight ? 'text-red-400' : 'text-gray-100'}`}>
        {value}
      </p>
    </div>
  );
}
