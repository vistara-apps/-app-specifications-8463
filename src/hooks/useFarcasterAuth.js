import { useState, useEffect } from 'react';

// Mock Farcaster auth - in real implementation would use @farcaster/frame-sdk
export function useFarcasterAuth() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Mock authentication - in real app would use Frame SDK
    const mockUser = {
      fid: '123456',
      username: 'cryptotrader',
      displayName: 'Crypto Trader',
      avatar: null
    };

    setUser(mockUser);
    setIsAuthenticated(true);
  }, []);

  return {
    user,
    isAuthenticated
  };
}