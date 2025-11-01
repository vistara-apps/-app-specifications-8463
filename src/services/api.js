// Mock API service - in real implementation would integrate with actual blockchain APIs
export async function fetchWalletData(address, chain) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Mock data generation
  const generateMockTokens = () => [
    {
      symbol: 'ETH',
      name: 'Ethereum',
      currentBalance: 2.5,
      currentValue: 8750,
      totalInvested: 7500,
      totalPnL: 1250,
      totalPnLPercent: 16.67,
      avgBuyPrice: 3000,
      currentPrice: 3500,
      holdTime: '45 days',
      transactions: generateMockTransactions('ETH'),
      priceHistory: generateMockPriceHistory()
    },
    {
      symbol: 'USDC',
      name: 'USD Coin',
      currentBalance: 1500,
      currentValue: 1500,
      totalInvested: 1500,
      totalPnL: 0,
      totalPnLPercent: 0,
      avgBuyPrice: 1.00,
      currentPrice: 1.00,
      holdTime: '12 days',
      transactions: generateMockTransactions('USDC'),
      priceHistory: generateMockPriceHistory(1.00)
    },
    {
      symbol: 'BASE',
      name: 'Base',
      currentBalance: 100,
      currentValue: 850,
      totalInvested: 1000,
      totalPnL: -150,
      totalPnLPercent: -15,
      avgBuyPrice: 10.00,
      currentPrice: 8.50,
      holdTime: '30 days',
      transactions: generateMockTransactions('BASE'),
      priceHistory: generateMockPriceHistory(8.50)
    }
  ];

  const generateMockTransactions = (symbol) => [
    {
      id: `tx-${symbol}-1`,
      type: 'BUY',
      tokenSymbol: symbol,
      amount: 1.0,
      valueUSD: 3500,
      priceUSD: 3500,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      txHash: '0x123...'
    },
    {
      id: `tx-${symbol}-2`,
      type: 'BUY',
      tokenSymbol: symbol,
      amount: 1.5,
      valueUSD: 4500,
      priceUSD: 3000,
      timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      txHash: '0x456...'
    }
  ];

  const generateMockPriceHistory = (basePrice = 3500) => {
    const history = [];
    const now = new Date();
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const randomChange = (Math.random() - 0.5) * 0.1;
      const price = basePrice * (1 + randomChange);
      
      history.push({
        timestamp: date.toISOString(),
        price: price,
        volume: Math.random() * 1000000
      });
    }
    
    return history;
  };

  const tokens = generateMockTokens();
  const allTransactions = tokens.flatMap(token => token.transactions);
  
  // Calculate wallet totals
  const totalValue = tokens.reduce((sum, token) => sum + token.currentValue, 0);
  const totalPnL = tokens.reduce((sum, token) => sum + token.totalPnL, 0);

  return {
    totalValue,
    totalPnL,
    tokens,
    transactions: allTransactions,
    lastSynced: new Date()
  };
}

// Mock price fetching
export async function fetchTokenPrice(tokenId) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock prices
  const mockPrices = {
    'ethereum': 3500,
    'usd-coin': 1.00,
    'base': 8.50
  };
  
  return mockPrices[tokenId] || 1;
}

// Mock transaction fetching
export async function fetchTransactionHistory(address, chain) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return mock transaction data
  return [
    {
      hash: '0x123...',
      type: 'BUY',
      tokenSymbol: 'ETH',
      amount: 1.0,
      priceUSD: 3500,
      timestamp: new Date().toISOString()
    }
  ];
}