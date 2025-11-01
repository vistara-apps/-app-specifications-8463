import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { WalletInputModal } from './components/WalletInputModal';
import { Dashboard } from './components/Dashboard';
import { TokenDetail } from './components/TokenDetail';
import { PremiumModal } from './components/PremiumModal';
import { usePortfolioStore } from './hooks/usePortfolioStore';
import { useFarcasterAuth } from './hooks/useFarcasterAuth';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedToken, setSelectedToken] = useState(null);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  
  const { portfolioData, isLoading, addWallet, removeWallet } = usePortfolioStore();
  const { user, isAuthenticated } = useFarcasterAuth();

  const handleAddWallet = async (address, chain) => {
    await addWallet(address, chain);
    setShowWalletModal(false);
  };

  const handleTokenClick = (token) => {
    setSelectedToken(token);
    setCurrentView('token-detail');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedToken(null);
  };

  const handleUnlockPremium = () => {
    setShowPremiumModal(true);
  };

  return (
    <AppShell 
      user={user}
      onAddWallet={() => setShowWalletModal(true)}
      onUnlockPremium={handleUnlockPremium}
    >
      {currentView === 'dashboard' && (
        <Dashboard
          portfolioData={portfolioData}
          isLoading={isLoading}
          onTokenClick={handleTokenClick}
          onAddWallet={() => setShowWalletModal(true)}
          onRemoveWallet={removeWallet}
          onUnlockPremium={handleUnlockPremium}
        />
      )}

      {currentView === 'token-detail' && selectedToken && (
        <TokenDetail
          token={selectedToken}
          onBack={handleBackToDashboard}
        />
      )}

      {showWalletModal && (
        <WalletInputModal
          onClose={() => setShowWalletModal(false)}
          onSubmit={handleAddWallet}
        />
      )}

      {showPremiumModal && (
        <PremiumModal
          onClose={() => setShowPremiumModal(false)}
        />
      )}
    </AppShell>
  );
}

export default App;