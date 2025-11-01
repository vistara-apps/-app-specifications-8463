import { useState, useEffect } from 'react';
import { fetchWalletData } from '../services/api';

export function usePortfolioStore() {
  const [portfolioData, setPortfolioData] = useState({
    wallets: [],
    tokens: [],
    summary: {
      totalValue: 0,
      totalPnL: 0,
      totalPnLPercent: 0,
      totalInvested: 0,
      topGainer: null,
      topLoser: null
    },
    recentTransactions: []
  });
  const [isLoading, setIsLoading] = useState(false);

  const addWallet = async (address, chain) => {
    setIsLoading(true);
    
    try {
      // Create wallet object
      const newWallet = {
        id: `${chain}-${address}`,
        address,
        chain,
        totalValue: 0,
        totalPnL: 0,
        lastSynced: null,
        isLoading: true,
        error: null
      };

      // Add wallet to state immediately
      setPortfolioData(prev => ({
        ...prev,
        wallets: [...prev.wallets, newWallet]
      }));

      // Fetch wallet data
      const walletData = await fetchWalletData(address, chain);
      
      // Update wallet with fetched data
      setPortfolioData(prev => {
        const updatedWallets = prev.wallets.map(wallet => 
          wallet.id === newWallet.id 
            ? { ...wallet, ...walletData, isLoading: false, lastSynced: new Date() }
            : wallet
        );

        // Recalculate portfolio aggregations
        const aggregatedData = aggregatePortfolioData(updatedWallets);
        
        return {
          wallets: updatedWallets,
          ...aggregatedData
        };
      });

    } catch (error) {
      // Update wallet with error state
      setPortfolioData(prev => ({
        ...prev,
        wallets: prev.wallets.map(wallet => 
          wallet.id === `${chain}-${address}`
            ? { ...wallet, isLoading: false, error: error.message }
            : wallet
        )
      }));
      
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const removeWallet = (walletId) => {
    setPortfolioData(prev => {
      const updatedWallets = prev.wallets.filter(wallet => wallet.id !== walletId);
      const aggregatedData = aggregatePortfolioData(updatedWallets);
      
      return {
        wallets: updatedWallets,
        ...aggregatedData
      };
    });
  };

  const aggregatePortfolioData = (wallets) => {
    // Mock aggregation logic - in real app this would be more complex
    const tokens = [];
    const recentTransactions = [];
    
    let totalValue = 0;
    let totalInvested = 0;
    let totalPnL = 0;

    // Aggregate data from all wallets
    wallets.forEach(wallet => {
      if (wallet.tokens) {
        tokens.push(...wallet.tokens);
      }
      if (wallet.transactions) {
        recentTransactions.push(...wallet.transactions);
      }
      totalValue += wallet.totalValue || 0;
      totalPnL += wallet.totalPnL || 0;
    });

    // Calculate total P&L percentage
    const totalPnLPercent = totalInvested > 0 ? (totalPnL / totalInvested) * 100 : 0;

    // Find top gainer and loser
    const sortedTokens = tokens.sort((a, b) => (b.totalPnL || 0) - (a.totalPnL || 0));
    const topGainer = sortedTokens.find(token => (token.totalPnL || 0) > 0);
    const topLoser = sortedTokens.reverse().find(token => (token.totalPnL || 0) < 0);

    // Sort recent transactions by timestamp
    recentTransactions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return {
      tokens: tokens.slice(0, 20), // Limit to top 20 tokens
      summary: {
        totalValue,
        totalPnL,
        totalPnLPercent,
        totalInvested,
        topGainer,
        topLoser
      },
      recentTransactions: recentTransactions.slice(0, 50) // Limit to recent 50 transactions
    };
  };

  return {
    portfolioData,
    isLoading,
    addWallet,
    removeWallet
  };
}