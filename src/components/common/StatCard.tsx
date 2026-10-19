import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  icon?: React.ReactNode;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subtitle,
  trend,
  icon,
  className = '',
}) => {
  return (
    <div className={`p-5 bg-white border border-stone-200 rounded-xl transition-all ${className}`}>
      <div className="flex items-center justify-between text-stone-500 mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-stone-600">{label}</span>
        {icon && <div className="text-stone-400">{icon}</div>}
      </div>
      <div className="text-2xl font-bold text-stone-900 tabular-nums tracking-tight">
        {value}
      </div>
      {(subtitle || trend) && (
        <div className="flex items-center gap-2 mt-1.5 text-xs text-stone-500">
          {trend && (
            <span
              className={`font-medium ${
                trend.isPositive ? 'text-emerald-700' : 'text-stone-600'
              }`}
            >
              {trend.value}
            </span>
          )}
          {subtitle && <span>{subtitle}</span>}
        </div>
      )}
    </div>
  );
};
