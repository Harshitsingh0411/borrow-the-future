import React from 'react';

interface PriceDisplayProps {
  amount: number;
  period?: 'day' | 'week' | 'total' | null;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  amount,
  period = 'day',
  size = 'md',
  className = '',
}) => {
  const sizeMap = {
    sm: { amount: 'text-sm font-semibold', period: 'text-xs' },
    md: { amount: 'text-base font-semibold', period: 'text-xs' },
    lg: { amount: 'text-xl font-bold', period: 'text-sm' },
    xl: { amount: 'text-2xl font-bold', period: 'text-sm' },
  };

  return (
    <div className={`inline-flex items-baseline gap-1 ${className}`}>
      <span className={`${sizeMap[size].amount} text-stone-900 tabular-nums`}>
        ${amount.toFixed(0)}
      </span>
      {period && (
        <span className={`${sizeMap[size].period} text-stone-500 font-normal`}>
          /{period}
        </span>
      )}
    </div>
  );
};
