import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ArrowRightLeft, Clock } from 'lucide-react';

export function TransactionTimeline({ transactions }) {
  const getTransactionIcon = (type) => {
    switch (type) {
      case 'BUY':
        return <ArrowDownLeft className="w-4 h-4 text-profit" />;
      case 'SELL':
        return <ArrowUpRight className="w-4 h-4 text-loss" />;
      case 'SWAP':
        return <ArrowRightLeft className="w-4 h-4 text-primary" />;
      default:
        return <Clock className="w-4 h-4 text-textMuted" />;
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffHours = Math.floor((now - time) / (1000 * 60 * 60));
    
    if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    }
  };

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-8 text-textMuted">
        <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">No recent transactions</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.slice(0, 10).map((tx, index) => (
        <div 
          key={tx.id || index} 
          className="flex items-center space-x-3 p-3 bg-surface border border-border rounded-lg hover:bg-surfaceHover transition-colors duration-200"
        >
          <div className="flex-shrink-0">
            {getTransactionIcon(tx.type)}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div className="font-medium text-text text-sm">
                {tx.type} {tx.tokenSymbol}
              </div>
              <div className="text-xs text-textMuted">
                {formatTime(tx.timestamp)}
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-1">
              <div className="text-xs text-textMuted">
                {tx.amount.toLocaleString()} {tx.tokenSymbol}
              </div>
              <div className="text-xs font-mono text-text">
                ${tx.valueUSD.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}