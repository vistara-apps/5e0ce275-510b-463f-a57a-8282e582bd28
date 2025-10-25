'use client';

import { NFTCard } from './NFTCard';

const mockNFTs = [
  {
    id: '1',
    name: 'Neko Emo Massacre',
    collection: 'Massacre',
    price: '0.08',
    image: 'https://i.imgur.com/placeholder1.jpg',
    creator: {
      name: 'Pink Kitty',
      avatar: 'https://i.imgur.com/avatar1.jpg',
      rating: 4.8,
      sales: '12.4k'
    },
    boostCount: 234,
    gradient: 'from-pink-500 to-purple-600'
  },
  {
    id: '2',
    name: 'NFT | Gen Clothing',
    collection: 'Many Skins',
    price: '0.05',
    image: 'https://i.imgur.com/placeholder2.jpg',
    creator: {
      name: 'The Viper',
      avatar: 'https://i.imgur.com/avatar2.jpg',
      rating: 4.9,
      sales: '15.2k'
    },
    boostCount: 189,
    gradient: 'from-purple-500 to-blue-600'
  },
  {
    id: '3',
    name: 'NFT: Man Vs Robot',
    collection: 'Man Vs Robot',
    price: '0.03',
    image: 'https://i.imgur.com/placeholder3.jpg',
    creator: {
      name: 'Eren Isan',
      avatar: 'https://i.imgur.com/avatar3.jpg',
      rating: 4.7,
      sales: '8.9k'
    },
    boostCount: 156,
    gradient: 'from-cyan-500 to-blue-600'
  },
  {
    id: '4',
    name: 'Neon Girl Anime',
    collection: 'Anime-Rave',
    price: '0.04',
    image: 'https://i.imgur.com/placeholder4.jpg',
    creator: {
      name: 'E-Artisan',
      avatar: 'https://i.imgur.com/avatar4.jpg',
      rating: 4.6,
      sales: '6.8k'
    },
    boostCount: 198,
    gradient: 'from-blue-500 to-cyan-600'
  },
  {
    id: '5',
    name: 'Person Chambers',
    collection: 'Techno Beats',
    price: '0.06',
    image: 'https://i.imgur.com/placeholder5.jpg',
    creator: {
      name: 'Neon Isan',
      avatar: 'https://i.imgur.com/avatar5.jpg',
      rating: 4.5,
      sales: '5.2k'
    },
    boostCount: 145,
    gradient: 'from-red-500 to-pink-600'
  },
  {
    id: '6',
    name: 'Womb of Creation for',
    collection: 'Mystic Beats',
    price: '0.07',
    image: 'https://i.imgur.com/placeholder6.jpg',
    creator: {
      name: 'Neon Isan',
      avatar: 'https://i.imgur.com/avatar6.jpg',
      rating: 4.8,
      sales: '9.1k'
    },
    boostCount: 223,
    gradient: 'from-purple-500 to-pink-600'
  },
  {
    id: '7',
    name: 'NFT: Love & Madness',
    collection: 'Cyber Beats',
    price: '0.04',
    image: 'https://i.imgur.com/placeholder7.jpg',
    creator: {
      name: 'Neon Isan',
      avatar: 'https://i.imgur.com/avatar7.jpg',
      rating: 4.7,
      sales: '7.3k'
    },
    boostCount: 167,
    gradient: 'from-pink-500 to-purple-600'
  },
  {
    id: '8',
    name: 'Emily Fans',
    collection: 'Mystic Beats',
    price: '0.05',
    image: 'https://i.imgur.com/placeholder8.jpg',
    creator: {
      name: 'Neon Isan',
      avatar: 'https://i.imgur.com/avatar8.jpg',
      rating: 4.9,
      sales: '11.5k'
    },
    boostCount: 201,
    gradient: 'from-blue-500 to-purple-600'
  },
];

export function NFTGrid() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockNFTs.map((nft) => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
    </div>
  );
}
