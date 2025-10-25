'use client';

import { Wallet, ExternalLink } from 'lucide-react';

export function WalletIntegrationPanel() {
  return (
    <div className="glass-effect rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-lg flex items-center gap-2">
          <Wallet className="text-primary" size={20} />
          Connect Wallet
        </h3>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Coinbase Wallet</span>
            <ExternalLink size={16} className="text-text-secondary" />
          </div>
          <button className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent font-semibold shadow-button hover:shadow-lg transition-all">
            Connect Wallet
          </button>
        </div>

        <div className="p-4 rounded-lg glass-effect">
          <p className="text-sm text-text-secondary mb-3">
            Connect your wallet to start curating and collecting NFTs on Base
          </p>
          <ul className="space-y-2 text-xs text-text-secondary">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              Gasless transactions with Paymaster
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              Earn reputation by boosting NFTs
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              Share your collection via Frames
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
