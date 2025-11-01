import React, { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { validateWalletAddress } from '../utils/validation';
import { getChainIcon } from '../utils/helpers';

const SUPPORTED_CHAINS = [
  { id: 'ETH', name: 'Ethereum', color: 'bg-blue-500' },
  { id: 'BASE', name: 'Base', color: 'bg-blue-600' },
  { id: 'BSC', name: 'BSC', color: 'bg-yellow-500' },
  { id: 'SOL', name: 'Solana', color: 'bg-purple-500' },
  { id: 'POLYGON', name: 'Polygon', color: 'bg-purple-600' }
];

export function WalletInputModal({ onClose, onSubmit }) {
  const [address, setAddress] = useState('');
  const [selectedChain, setSelectedChain] = useState('ETH');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate address
    if (!validateWalletAddress(address, selectedChain)) {
      setError('Invalid wallet address for selected chain');
      return;
    }

    setIsLoading(true);
    
    try {
      await onSubmit(address.trim(), selectedChain);
    } catch (err) {
      setError(err.message || 'Failed to add wallet');
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface border border-border rounded-lg max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text">Add Wallet</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-border rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-textMuted" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Chain Selection */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Select Chain
            </label>
            <div className="grid grid-cols-2 gap-2">
              {SUPPORTED_CHAINS.map((chain) => (
                <button
                  key={chain.id}
                  type="button"
                  onClick={() => setSelectedChain(chain.id)}
                  className={`
                    flex items-center space-x-2 p-3 rounded-lg border transition-all duration-200
                    ${selectedChain === chain.id 
                      ? 'border-primary bg-primary/10 text-primary' 
                      : 'border-border bg-surface text-textMuted hover:border-border/50'
                    }
                  `}
                >
                  {getChainIcon(chain.id)}
                  <span className="text-sm font-medium">{chain.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Address Input */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Wallet Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={`Enter ${selectedChain} address...`}
              className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-text placeholder-textMuted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-sm text-loss bg-loss/10 border border-loss/20 rounded-lg p-3">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !address.trim()}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-primary hover:bg-primary/80 disabled:bg-primary/50 text-white rounded-lg transition-colors duration-200"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Adding Wallet...</span>
              </>
            ) : (
              <span>Add Wallet</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}