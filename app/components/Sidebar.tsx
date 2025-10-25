'use client';

import { Home, TrendingUp, Flame, Users, Bell, Wallet, Settings2 } from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  { icon: Home, label: 'Search', active: true },
  { icon: TrendingUp, label: 'Discover', active: false },
  { icon: Flame, label: 'Curations', active: false },
  { icon: Users, label: 'Connections', active: false },
  { icon: Bell, label: 'Frames', active: false },
  { icon: Settings2, label: 'Fusions', active: false },
  { icon: Wallet, label: 'Ad libs', active: false },
  { icon: Users, label: 'Down trends', active: false },
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState('Search');

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-surface border-r border-white/10 p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <span className="text-xl font-bold">M</span>
        </div>
        <span className="text-xl font-bold gradient-text">MintQuest</span>
      </div>

      <div className="flex items-center gap-3 mb-8 p-3 rounded-lg glass-effect">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500"></div>
        <div>
          <p className="font-semibold text-sm">BestMints</p>
          <p className="text-xs text-text-secondary">Curator</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;
          
          return (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-button'
                  : 'text-text-secondary hover:bg-white/5 hover:text-fg'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:bg-white/5 hover:text-fg transition-all">
          <Wallet size={20} />
          <span className="font-medium">Wallet</span>
        </button>
      </div>
    </aside>
  );
}
