import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Plus, Zap, Menu } from 'lucide-react';

export function AppShell({ children, user, onAddWallet, onUnlockPremium }) {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-effect border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CT</span>
              </div>
              <h1 className="text-xl font-bold text-text">ChainTrace</h1>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-3">
              <button
                onClick={onAddWallet}
                className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-colors duration-200"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Wallet</span>
              </button>
              
              <button
                onClick={onUnlockPremium}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-accent to-emerald-500 hover:from-accent/80 hover:to-emerald-500/80 text-white rounded-lg transition-all duration-200"
              >
                <Zap className="w-4 h-4" />
                <span className="hidden sm:inline">Unlock AI</span>
              </button>

              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6">
        {children}
      </main>
    </div>
  );
}