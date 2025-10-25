'use client';

import { Star, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface NFTCardProps {
  nft: {
    id: string;
    name: string;
    collection: string;
    price: string;
    image: string;
    creator: {
      name: string;
      avatar: string;
      rating: number;
      sales: string;
    };
    boostCount: number;
    gradient: string;
  };
}

export function NFTCard({ nft }: NFTCardProps) {
  const [isBoosted, setIsBoosted] = useState(false);
  const [boostCount, setBoostCount] = useState(nft.boostCount);

  const handleBoost = () => {
    setIsBoosted(!isBoosted);
    setBoostCount(prev => isBoosted ? prev - 1 : prev + 1);
  };

  return (
    <div className="group relative rounded-lg glass-effect overflow-hidden hover:shadow-card transition-all duration-300">
      <div className={`absolute inset-0 bg-gradient-to-br ${nft.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
      
      <div className="relative p-4">
        <div className="aspect-square rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 mb-4 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-6xl">
            🎨
          </div>
        </div>

        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1 line-clamp-1">{nft.name}</h3>
            <p className="text-sm text-text-secondary">{nft.collection}</p>
          </div>
          
          <button
            onClick={handleBoost}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              isBoosted
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-button'
                : 'glass-effect hover:bg-white/10'
            }`}
          >
            <TrendingUp size={14} />
            <span>{boostCount}</span>
          </button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500"></div>
            <div>
              <p className="text-sm font-medium">{nft.creator.name}</p>
              <div className="flex items-center gap-1 text-xs text-text-secondary">
                <Star size={10} className="fill-yellow-500 text-yellow-500" />
                <span>{nft.creator.rating}</span>
                <span className="mx-1">•</span>
                <span>{nft.creator.sales}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            <p className="text-xs text-text-secondary mb-1">Floor Price</p>
            <p className="font-bold text-lg">{nft.price} ETH</p>
          </div>
          
          <button className="px-6 py-2 rounded-full bg-gradient-to-r from-primary to-accent font-semibold shadow-button hover:shadow-lg transition-all">
            Collect
          </button>
        </div>
      </div>
    </div>
  );
}
