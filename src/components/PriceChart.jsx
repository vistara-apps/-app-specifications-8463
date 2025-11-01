import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';

export function PriceChart({ data, transactions, symbol }) {
  const [timeRange, setTimeRange] = useState('7D');

  const timeRanges = [
    { id: '7D', label: '7D' },
    { id: '30D', label: '30D' },
    { id: 'ALL', label: 'All' }
  ];

  // Filter data based on time range
  const filterDataByRange = (data, range) => {
    if (!data || data.length === 0) return [];
    
    const now = new Date();
    let cutoffDate;
    
    switch (range) {
      case '7D':
        cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30D':
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      default:
        return data;
    }
    
    return data.filter(item => new Date(item.timestamp) >= cutoffDate);
  };

  const filteredData = filterDataByRange(data, timeRange);

  const formatPrice = (value) => {
    return `$${value.toFixed(4)}`;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  // Generate mock data if no real data available
  const generateMockData = () => {
    const mockData = [];
    const basePrice = 2000; // Example base price
    const now = new Date();
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const randomChange = (Math.random() - 0.5) * 0.1;
      const price = basePrice * (1 + randomChange);
      
      mockData.push({
        timestamp: date.toISOString(),
        price: price,
        volume: Math.random() * 1000000
      });
    }
    
    return mockData;
  };

  const chartData = filteredData.length > 0 ? filteredData : generateMockData();

  if (!chartData || chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-textMuted">
        <div className="text-center">
          <div className="text-lg mb-2">No chart data available</div>
          <div className="text-sm">Price history will appear here once data is loaded</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text">{symbol} Price Chart</h3>
        
        <div className="flex bg-bg border border-border rounded-lg p-1">
          {timeRanges.map((range) => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-3 py-1 text-sm rounded transition-colors ${
                timeRange === range.id
                  ? 'bg-primary text-white'
                  : 'text-textMuted hover:text-text'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 20%, 28%)" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatDate}
              stroke="hsl(217, 10%, 64%)"
              fontSize={12}
            />
            <YAxis 
              tickFormatter={formatPrice}
              stroke="hsl(217, 10%, 64%)"
              fontSize={12}
            />
            <Tooltip 
              formatter={(value) => [formatPrice(value), 'Price']}
              labelFormatter={(timestamp) => new Date(timestamp).toLocaleString()}
              contentStyle={{
                backgroundColor: 'hsl(217, 33%, 17%)',
                border: '1px solid hsl(217, 20%, 28%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="hsl(217, 91%, 60%)" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, stroke: 'hsl(217, 91%, 60%)', strokeWidth: 2 }}
            />
            
            {/* Transaction markers */}
            {transactions?.map((tx, index) => (
              <ReferenceDot
                key={index}
                x={tx.timestamp}
                y={tx.priceUSD}
                r={4}
                fill={tx.type === 'BUY' ? 'hsl(142, 76%, 36%)' : 'hsl(0, 84%, 60%)'}
                stroke="white"
                strokeWidth={2}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          <span className="text-textMuted">Price</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-profit rounded-full"></div>
          <span className="text-textMuted">Buy</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-loss rounded-full"></div>
          <span className="text-textMuted">Sell</span>
        </div>
      </div>
    </div>
  );
}