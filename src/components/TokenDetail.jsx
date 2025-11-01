import React, { useState } from 'react';
import { ArrowLeft, Share2, TrendingUp, TrendingDown } from 'lucide-react';
import { PnLBadge } from './PnLBadge';
import { TransactionTimeline } from './TransactionTimeline';
import { PriceChart } from './PriceChart';
import { getTokenIcon } from '../utils/helpers';

export function TokenDetail({ token, onBack }) {
  const [activeTab, setActiveTab] = useState('overview');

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
    holdTime,
    transactions,
    priceHistory
  } = token;

  const handleShare = () => {
    // TODO: Implement Farcaster sharing
    console.log('Share token performance:', symbol);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'chart', label: 'Chart' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-textMuted" />
          </button>
          
          <div className="flex items-center space-x-3">
            {getTokenIcon(symbol)}
            <div>
              <h1 className="text-2xl font-bold text-text">{symbol}</h1>
              <p className="text-textMuted">{name}</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleShare}
          className="flex items-center space-x-2 px-4 py-2 bg-surface hover:bg-surfaceHover border border-border rounded-lg transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="text-textMuted text-sm mb-1">Current Balance</div>
          <div className="text-xl font-bold text-text">
            {currentBalance.toLocaleString()} {symbol}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="text-textMuted text-sm mb-1">Current Value</div>
          <div className="text-xl font-bold text-text">
            ${currentValue.toLocaleString()}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="text-textMuted text-sm mb-1">Total Invested</div>
          <div className="text-xl font-bold text-text">
            ${totalInvested.toLocaleString()}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="text-textMuted text-sm mb-1">P&L</div>
          <PnLBadge value={totalPnL} percent={totalPnLPercent} size="large" />
        </div>
      </div>

      {/* Price Info */}
      <div className="bg-surface border border-border rounded-lg p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div>
            <div className="text-textMuted text-sm mb-1">Current Price</div>
            <div className="text-2xl font-bold text-text">
              ${currentPrice.toFixed(4)}
            </div>
          </div>

          <div>
            <div className="text-textMuted text-sm mb-1">Average Buy Price</div>
            <div className="text-2xl font-bold text-text">
              ${avgBuyPrice.toFixed(4)}
            </div>
          </div>

          {holdTime && (
            <div>
              <div className="text-textMuted text-sm mb-1">Hold Time</div>
              <div className="text-2xl font-bold text-text">
                {holdTime}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-textMuted hover:text-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text">Performance Metrics</h3>
              <div className="bg-surface border border-border rounded-lg p-6 space-y-4">
                <div className="flex justify-between">
                  <span className="text-textMuted">Return on Investment</span>
                  <span className={`font-semibold ${totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {totalPnLPercent.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textMuted">Profit/Loss</span>
                  <span className={`font-semibold ${totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
                    ${totalPnL.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textMuted">Total Transactions</span>
                  <span className="font-semibold text-text">
                    {transactions?.length || 0}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text">Recent Activity</h3>
              <div className="bg-surface border border-border rounded-lg p-4">
                <TransactionTimeline transactions={transactions?.slice(0, 5) || []} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="bg-surface border border-border rounded-lg p-6">
            <TransactionTimeline transactions={transactions || []} />
          </div>
        )}

        {activeTab === 'chart' && (
          <div className="bg-surface border border-border rounded-lg p-6">
            <PriceChart 
              data={priceHistory || []} 
              transactions={transactions || []}
              symbol={symbol}
            />
          </div>
        )}
      </div>
    </div>
  );
}