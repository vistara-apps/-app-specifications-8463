import React, { useState } from 'react';
import { X, Zap, Brain, TrendingUp, Target } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function PremiumModal({ onClose }) {
  const [isLoading, setIsLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const handleUnlock = async () => {
    setIsLoading(true);
    
    try {
      await createSession();
      // On successful payment, close modal and refresh app state
      onClose();
      // TODO: Update user premium status
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: <Brain className="w-5 h-5" />,
      title: 'AI Pattern Recognition',
      description: 'Discover your trading patterns and biases'
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Performance Insights',
      description: 'Get personalized trading recommendations'
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: 'Smart Alerts',
      description: 'Receive notifications when patterns repeat'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface border border-border rounded-lg max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Zap className="w-6 h-6 text-accent" />
            <h2 className="text-xl font-semibold text-text">Unlock AI Insights</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-border rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-textMuted" />
          </button>
        </div>

        {/* Features */}
        <div className="space-y-4 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="flex-shrink-0 p-2 bg-accent/10 rounded-lg text-accent">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-medium text-text">{feature.title}</h3>
                <p className="text-sm text-textMuted">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="bg-gradient-to-r from-accent/10 to-emerald-500/10 border border-accent/20 rounded-lg p-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-text mb-1">$2.00</div>
            <div className="text-sm text-textMuted">One-time unlock</div>
          </div>
        </div>

        {/* Example Insight */}
        <div className="bg-bg border border-border rounded-lg p-4 mb-6">
          <div className="text-sm text-textMuted mb-2">Example AI Insight:</div>
          <div className="text-text">
            "You sell ETH winners 23% too early on average. Your best trades held for 12+ days. 
            Consider setting longer hold targets for better returns."
          </div>
        </div>

        {/* Unlock Button */}
        <button
          onClick={handleUnlock}
          disabled={isLoading}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-accent to-emerald-500 hover:from-accent/80 hover:to-emerald-500/80 disabled:opacity-50 text-white rounded-lg transition-all duration-200"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Processing Payment...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Unlock AI Insights</span>
            </>
          )}
        </button>

        <div className="text-xs text-textMuted text-center mt-3">
          Secure payment via wallet connection
        </div>
      </div>
    </div>
  );
}