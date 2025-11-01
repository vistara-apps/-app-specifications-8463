import React from 'react';
import { PortfolioSummary } from './PortfolioSummary';
import { WalletCard } from './WalletCard';
import { TokenCard } from './TokenCard';
import { TransactionTimeline } from './TransactionTimeline';
import { EmptyState } from './EmptyState';
import { LoadingState } from './LoadingState';

export function Dashboard({ 
  portfolioData, 
  isLoading, 
  onTokenClick, 
  onAddWallet, 
  onRemoveWallet,
  onUnlockPremium 
}) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (!portfolioData?.wallets?.length) {
    return <EmptyState onAddWallet={onAddWallet} />;
  }

  const { wallets, tokens, summary, recentTransactions } = portfolioData;

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <PortfolioSummary summary={summary} onUnlockPremium={onUnlockPremium} />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column - Wallets */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text">Wallets</h2>
            <span className="text-sm text-textMuted">{wallets.length}</span>
          </div>
          
          <div className="space-y-3">
            {wallets.map((wallet) => (
              <WalletCard
                key={wallet.id}
                wallet={wallet}
                onRemove={() => onRemoveWallet(wallet.id)}
              />
            ))}
          </div>
        </div>

        {/* Center Column - Tokens */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text">Holdings</h2>
            <span className="text-sm text-textMuted">{tokens.length} tokens</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tokens.map((token) => (
              <TokenCard
                key={token.symbol}
                token={token}
                onClick={() => onTokenClick(token)}
              />
            ))}
          </div>
        </div>

        {/* Right Column - Recent Activity */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-semibold text-text">Recent Activity</h2>
          <TransactionTimeline transactions={recentTransactions} />
        </div>
      </div>
    </div>
  );
}