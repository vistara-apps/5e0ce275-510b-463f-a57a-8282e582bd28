'use client';

import { TrendingUp, Flame } from 'lucide-react';

const trendingNFTs = [
  { name: 'DeFiBoost', price: '$1.2k', change: '+12%', color: 'from-orange-500 to-red-500' },
  { name: 'Audio Remix Analyzer', price: '$0.8k', change: '+8%', color: 'from-purple-500 to-pink-500' },
  { name: 'Plasma Synthesis', price: '$1.5k', change: '+15%', color: 'from-blue-500 to-cyan-500' },
];

const walletIntegrations = [
  { name: 'DeFiBoost', value: '1 Per Gal', icon: '🔥' },
  { name: 'Plasma', value: '$951.5m', icon: '💜' },
  { name: 'Crypto-Boost', value: '0.8 JKL', icon: '💚' },
];

export function TrendingPanel() {
  return (
    <div className="space-y-6">
      <div className="glass-effect rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Flame className="text-orange-500" size={20} />
            Partnerships
          </h3>
          <button className="text-sm text-primary hover:text-accent transition-colors">
            View All
          </button>
        </div>

        <div className="space-y-4">
          {[
            { label: 'All', count: 6, active: true },
            { label: 'Anime', count: 3, active: false },
            { label: 'Manga', count: 2, active: false },
          ].map((category) => (
            <button
              key={category.label}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                category.active
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-button'
                  : 'glass-effect hover:bg-white/5'
              }`}
            >
              <span className="font-medium">{category.label}</span>
              <span className="text-sm opacity-80">{category.count}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-text-secondary">Reputation Score</span>
            <span className="font-bold text-2xl gradient-text">56.0</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Boosts Given</span>
              <span className="font-semibold">234</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Successful Picks</span>
              <span className="font-semibold">89%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-effect rounded-lg p-6">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <TrendingUp className="text-primary" size={20} />
          Wallet Integration
        </h3>

        <div className="space-y-3">
          {walletIntegrations.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg glass-effect hover:bg-white/5 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium text-sm">{item.name}</span>
              </div>
              <span className="text-sm font-semibold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
