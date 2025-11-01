import React from 'react';
import { TrendingUp, TrendingDown, Share2 } from 'lucide-react';
import { PnLBadge } from './PnLBadge';
import { getTokenIcon } from '../utils/helpers';

export function TokenCard({ token, onClick }) {
  const { 
    symbol, 
    name, 
    currentBalance, 
    currentValue, 
    totalInvested, 
    totalPnL, 
    totalPnLPercent, 
    avgBuyPrice, 
    currentPrice,
    holdTime 
  } = token;

  const handleShare = (e) => {
    e.stopPropagation();
    // TODO: Implement Farcaster sharing
    console.log('Share token performance:', symbol);
  };

  return (
    <div 
      className="bg-surface border border-border rounded-lg p-4 hover:bg-surfaceHover transition-all duration-200 cursor-pointer hover:shadow-cardHover group"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          {getTokenIcon(symbol)}
          <div>
            <h3 className="font-semibold text-text">{symbol}</h3>
            <p className="text-xs text-textMuted">{name}</p>
          </div>
        </div>
        
        <button
          onClick={handleShare}
          className="p-2 hover:bg-border rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Share2 className="w-4 h-4 text-textMuted" />
        </button>
      </div>

      {/* Balance and Value */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-xs text-textMuted">Balance</span>
          <span className="text-sm font-mono text-text">
            {currentBalance.toLocaleString()} {symbol}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs text-textMuted">Value</span>
          <span className="text-sm font-semibold text-text">
            ${currentValue.toLocaleString()}
          </span>
        </div>
      </div>

      {/* P&L */}
      <div className="mb-4">
        <PnLBadge 
          value={totalPnL} 
          percent={totalPnLPercent} 
          className="w-full justify-center"
        />
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-textMuted">Avg Buy</span>
          <div className="font-mono text-text">
            ${avgBuyPrice.toFixed(4)}
          </div>
        </div>
        <div>
          <span className="text-textMuted">Current</span>
          <div className="font-mono text-text">
            ${currentPrice.toFixed(4)}
          </div>
        </div>
      </div>

      {/* Hold Time */}
      {holdTime && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center justify-between text-xs">
            <span className="text-textMuted">Hold Time</span>
            <span className="text-textMuted">{holdTime}</span>
          </div>
        </div>
      )}
    </div>
  );
}