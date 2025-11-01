import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Zap } from 'lucide-react';
import { PnLBadge } from './PnLBadge';

export function PortfolioSummary({ summary, onUnlockPremium }) {
  const { totalValue, totalPnL, totalPnLPercent, totalInvested, topGainer, topLoser } = summary;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Value */}
      <div className="bg-surface border border-border rounded-lg p-6 hover:bg-surfaceHover transition-colors duration-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-textMuted text-sm">Portfolio Value</span>
          <DollarSign className="w-4 h-4 text-textMuted" />
        </div>
        <div className="text-2xl font-bold text-text">
          ${totalValue.toLocaleString()}
        </div>
        <div className="text-xs text-textMuted mt-1">
          Invested: ${totalInvested.toLocaleString()}
        </div>
      </div>

      {/* Total P&L */}
      <div className="bg-surface border border-border rounded-lg p-6 hover:bg-surfaceHover transition-colors duration-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-textMuted text-sm">Total P&L</span>
          {totalPnL >= 0 ? 
            <TrendingUp className="w-4 h-4 text-profit" /> : 
            <TrendingDown className="w-4 h-4 text-loss" />
          }
        </div>
        <div className="text-2xl font-bold text-text">
          <PnLBadge value={totalPnL} percent={totalPnLPercent} size="large" />
        </div>
      </div>

      {/* Top Gainer */}
      {topGainer && (
        <div className="bg-surface border border-border rounded-lg p-6 hover:bg-surfaceHover transition-colors duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-textMuted text-sm">Top Gainer</span>
            <TrendingUp className="w-4 h-4 text-profit" />
          </div>
          <div className="text-lg font-semibold text-text">
            {topGainer.symbol}
          </div>
          <PnLBadge value={topGainer.pnl} percent={topGainer.pnlPercent} />
        </div>
      )}

      {/* Premium Banner or Top Loser */}
      {topLoser ? (
        <div className="bg-surface border border-border rounded-lg p-6 hover:bg-surfaceHover transition-colors duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-textMuted text-sm">Top Loser</span>
            <TrendingDown className="w-4 h-4 text-loss" />
          </div>
          <div className="text-lg font-semibold text-text">
            {topLoser.symbol}
          </div>
          <PnLBadge value={topLoser.pnl} percent={topLoser.pnlPercent} />
        </div>
      ) : (
        <div 
          className="gradient-bg border border-accent/30 rounded-lg p-6 cursor-pointer hover:border-accent/50 transition-all duration-200"
          onClick={onUnlockPremium}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-accent text-sm font-medium">AI Insights</span>
            <Zap className="w-4 h-4 text-accent animate-pulse-glow" />
          </div>
          <div className="text-lg font-semibold text-text mb-1">
            Unlock Premium
          </div>
          <div className="text-xs text-textMuted">
            Get AI trading patterns for $2
          </div>
        </div>
      )}
    </div>
  );
}