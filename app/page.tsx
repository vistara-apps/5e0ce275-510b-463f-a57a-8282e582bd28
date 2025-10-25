'use client';

import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { NFTGrid } from './components/NFTGrid';
import { TrendingPanel } from './components/TrendingPanel';
import { WalletIntegrationPanel } from './components/WalletIntegrationPanel';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading MintQuest...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 ml-64">
          <Header />
          
          <div className="p-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <NFTGrid />
              </div>
              
              <div className="space-y-6">
                <WalletIntegrationPanel />
                <TrendingPanel />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
