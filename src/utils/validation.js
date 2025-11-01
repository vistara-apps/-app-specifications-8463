// Wallet address validation
export function validateWalletAddress(address, chain) {
  if (!address || typeof address !== 'string') return false;
  
  // Remove whitespace
  address = address.trim();
  
  switch (chain) {
    case 'ETH':
    case 'BASE':
    case 'BSC':
    case 'POLYGON':
      // Ethereum-style address validation
      return /^0x[a-fA-F0-9]{40}$/.test(address);
    
    case 'SOL':
      // Solana address validation (base58, 32-44 characters)
      return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address);
    
    default:
      return false;
  }
}

// Chain validation
export function validateChain(chain) {
  const supportedChains = ['ETH', 'BASE', 'BSC', 'SOL', 'POLYGON'];
  return supportedChains.includes(chain);
}

// Token symbol validation
export function validateTokenSymbol(symbol) {
  if (!symbol || typeof symbol !== 'string') return false;
  return /^[A-Z0-9]{1,10}$/.test(symbol.toUpperCase());
}

// Amount validation
export function validateAmount(amount) {
  if (typeof amount === 'string') {
    amount = parseFloat(amount);
  }
  return typeof amount === 'number' && !isNaN(amount) && amount > 0;
}

// Price validation
export function validatePrice(price) {
  return validateAmount(price);
}

// Transaction hash validation
export function validateTxHash(hash, chain) {
  if (!hash || typeof hash !== 'string') return false;
  
  switch (chain) {
    case 'ETH':
    case 'BASE':
    case 'BSC':
    case 'POLYGON':
      // Ethereum-style tx hash (0x + 64 hex characters)
      return /^0x[a-fA-F0-9]{64}$/.test(hash);
    
    case 'SOL':
      // Solana tx signature (base58, 88 characters)
      return /^[1-9A-HJ-NP-Za-km-z]{88}$/.test(hash);
    
    default:
      return false;
  }
}