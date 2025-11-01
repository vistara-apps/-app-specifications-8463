import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function PnLBadge({ value, percent, size = 'default', className = '' }) {
  const isProfit = value >= 0;
  const isZero = value === 0;
  
  const sizeClasses = {
    small: 'text-xs px-2 py-1',
    default: 'text-sm px-3 py-1.5',
    large: 'text-lg px-4 py-2'
  };

  const colorClasses = isZero 
    ? 'bg-surface text-textMuted border-border'
    : isProfit 
      ? 'bg-profit/10 text-profit border-profit/20' 
      : 'bg-loss/10 text-loss border-loss/20';

  return (
    <div className={`
      inline-flex items-center space-x-1 rounded-lg border font-medium
      ${sizeClasses[size]} ${colorClasses} ${className}
    `}>
      {!isZero && (
        <>
          {isProfit ? 
            <TrendingUp className="w-3 h-3" /> : 
            <TrendingDown className="w-3 h-3" />
          }
        </>
      )}
      
      <span>
        {isProfit && !isZero ? '+' : ''}${Math.abs(value).toLocaleString()}
      </span>
      
      {percent !== undefined && (
        <span className="text-xs opacity-80">
          ({isProfit && !isZero ? '+' : ''}{percent.toFixed(2)}%)
        </span>
      )}
    </div>
  );
}