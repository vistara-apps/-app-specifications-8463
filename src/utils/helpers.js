import React from 'react';

// Chain icons - using colored divs as placeholders
export function getChainIcon(chain) {
  const chainStyles = {
    ETH: 'bg-blue-500',
    BASE: 'bg-blue-600', 
    BSC: 'bg-yellow-500',
    SOL: 'bg-purple-500',
    POLYGON: 'bg-purple-600'
  };

  return (
    <div className={`w-5 h-5 rounded-full ${chainStyles[chain] || 'bg-gray-500'}`}>
      <span className="sr-only">{chain}</span>
    </div>
  );
}

// Token icons - using colored divs as placeholders
export function getTokenIcon(symbol) {
  const tokenStyles = {
    ETH: 'bg-blue-500',
    BTC: 'bg-orange-500',
    USDC: 'bg-blue-400',
    USDT: 'bg-green-500',
    BASE: 'bg-blue-600',
    SOL: 'bg-purple-500',
    MATIC: 'bg-purple-600',
    BNB: 'bg-yellow-500'
  };

  return (
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${tokenStyles[symbol] || 'bg-gray-500'}`}>
      {symbol.slice(0, 2)}
    </div>
  );
}

// Address truncation
export function truncateAddress(address, start = 6, end = 4) {
  if (!address) return '';
  if (address.length <= start + end) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

// Format currency
export function formatCurrency(amount, decimals = 2) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

// Format percentage
export function formatPercentage(percent, decimals = 2) {
  return `${percent >= 0 ? '+' : ''}${percent.toFixed(decimals)}%`;
}

// Format time ago
export function formatTimeAgo(timestamp) {
  const now = new Date();
  const time = new Date(timestamp);
  const diffMs = now - time;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffHours < 1) {
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    return `${diffMinutes}m ago`;
  } else if (diffHours < 24) {
    return `${diffHours}h ago`;
  } else if (diffDays < 30) {
    return `${diffDays}d ago`;
  } else {
    return time.toLocaleDateString();
  }
}

// Calculate hold time
export function calculateHoldTime(firstBuyDate) {
  const now = new Date();
  const start = new Date(firstBuyDate);
  const diffMs = now - start;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays < 1) {
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    return `${diffHours}h`;
  } else if (diffDays < 30) {
    return `${diffDays}d`;
  } else {
    const diffMonths = Math.floor(diffDays / 30);
    return `${diffMonths}mo`;
  }
}