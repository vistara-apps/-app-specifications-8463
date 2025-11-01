import React from 'react';
import { Copy, ExternalLink, X, CheckCircle, AlertCircle } from 'lucide-react';
import { getChainIcon, truncateAddress } from '../utils/helpers';

export function WalletCard({ wallet, onRemove }) {
  const { address, chain, totalValue, totalPnL, lastSynced, isLoading, error } = wallet;

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
  };

  const openExplorer = () => {
    const explorers = {
      ETH: `https://etherscan.io/address/${address}`,
      BASE: `https://basescan.org/address/${address}`,
      BSC: `https://bscscan.com/address/${address}`,
      SOL: `https://solscan.io/account/${address}`,
      POLYGON: `https://polygonscan.com/address/${address}`
    };
    
    window.open(explorers[chain], '_blank');
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-4 hover:bg-surfaceHover transition-colors duration-200 group">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getChainIcon(chain)}
          <span className="text-xs font-medium text-textMuted uppercase">
            {chain}
          </span>
        </div>
        
        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={copyAddress}
            className="p-1 hover:bg-border rounded"
          >
            <Copy className="w-3 h-3 text-textMuted" />
          </button>
          <button
            onClick={openExplorer}
            className="p-1 hover:bg-border rounded"
          >
            <ExternalLink className="w-3 h-3 text-textMuted" />
          </button>
          <button
            onClick={onRemove}
            className="p-1 hover:bg-border rounded"
          >
            <X className="w-3 h-3 text-textMuted" />
          </button>
        </div>
      </div>

      {/* Address */}
      <div className="mb-3">
        <div className="text-sm font-mono text-text">
          {truncateAddress(address)}
        </div>
      </div>

      {/* Value and P&L */}
      {!isLoading && !error && (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-textMuted">Value</span>
            <span className="text-sm font-semibold text-text">
              ${totalValue.toLocaleString()}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-xs text-textMuted">P&L</span>
            <span className={`text-sm font-semibold ${totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
              {totalPnL >= 0 ? '+' : ''}${totalPnL.toLocaleString()}
            </span>
          </div>
        </div>
      )}

      {/* Status */}
      <div className="mt-3 pt-3 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {isLoading ? (
              <>
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                <span className="text-xs text-textMuted">Syncing...</span>
              </>
            ) : error ? (
              <>
                <AlertCircle className="w-3 h-3 text-loss" />
                <span className="text-xs text-loss">Error</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-3 h-3 text-profit" />
                <span className="text-xs text-textMuted">Synced</span>
              </>
            )}
          </div>
          
          {lastSynced && !isLoading && (
            <span className="text-xs text-textMuted">
              {new Date(lastSynced).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}