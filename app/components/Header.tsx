'use client';

import { Search, Bell, Settings2 } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-surface/80 backdrop-blur-lg border-b border-white/10">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-1">Beaim a NFT marketplace</h1>
            <p className="text-text-secondary">Wallet: Collectible</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-white/10 transition-all">
              <Bell size={20} />
            </button>
            <button className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-white/10 transition-all">
              <Settings2 size={20} />
            </button>
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 font-semibold shadow-button hover:shadow-lg transition-all">
              Create
            </button>
            
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 border-2 border-surface"></div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-surface"></div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 border-2 border-surface"></div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
            <input
              type="text"
              placeholder="NFT Heaters"
              className="w-full pl-12 pr-4 py-3 rounded-lg glass-effect text-fg placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
            <input
              type="text"
              placeholder="Wallet Integration"
              className="w-80 pl-12 pr-4 py-3 rounded-lg glass-effect text-fg placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
