import React from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="text-center py-12">
      <div className="mb-6">
        <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-text mb-2">
          Loading Portfolio
        </h2>
        <p className="text-textMuted">
          Fetching transactions and calculating your P&L...
        </p>
      </div>

      <div className="max-w-md mx-auto">
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="space-y-3">
            <div className="h-4 bg-border rounded animate-pulse"></div>
            <div className="h-4 bg-border rounded animate-pulse w-3/4"></div>
            <div className="h-4 bg-border rounded animate-pulse w-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
}