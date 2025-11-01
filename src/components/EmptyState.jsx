import React from 'react';
import { Wallet, Plus } from 'lucide-react';

export function EmptyState({ onAddWallet }) {
  return (
    <div className="text-center py-12">
      <div className="mb-6">
        <div className="w-16 h-16 bg-surface border border-border rounded-lg flex items-center justify-center mx-auto mb-4">
          <Wallet className="w-8 h-8 text-textMuted" />
        </div>
        <h2 className="text-xl font-semibold text-text mb-2">
          Welcome to ChainTrace
        </h2>
        <p className="text-textMuted max-w-md mx-auto">
          Add your first wallet address to see your real P&L across all chains. 
          No wallet connection required - just paste your address.
        </p>
      </div>

      <button
        onClick={onAddWallet}
        className="inline-flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-primary/80 text-white rounded-lg transition-colors duration-200"
      >
        <Plus className="w-5 h-5" />
        <span>Add Your First Wallet</span>
      </button>

      <div className="mt-8 text-sm text-textMuted">
        <p>Supported chains: Ethereum, Base, BSC, Solana, Polygon</p>
      </div>
    </div>
  );
}