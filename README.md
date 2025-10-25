# MintQuest NFT Curator

A Base Mini App for socialized NFT discovery and curation, powered by Farcaster.

## Features

- 🎨 **Community-Driven NFT Spotlights**: Boost and discover trending NFTs through social engagement
- 🏆 **Curator Reputation System**: Build on-chain reputation with Basename integration
- ⚡ **One-Click Collections**: Seamless NFT interactions with gasless transactions
- 🖼️ **Dynamic NFT Showcase Frames**: Share interactive collection frames on Farcaster

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2 on Ethereum)
- **Wallet Integration**: OnchainKit, Coinbase Wallet
- **Social Layer**: Farcaster Frame SDK
- **Styling**: Tailwind CSS with Coinbase theme

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
# Add your OnchainKit API key
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Base Mini App Integration

This app follows official Base Mini Apps patterns:
- Uses `@coinbase/onchainkit` for wallet and transactions
- Uses `@farcaster/frame-sdk` for Farcaster integration
- Implements proper manifest at `/.well-known/farcaster.json`
- Supports gasless transactions via Paymaster

## Design System

The app uses the Coinbase theme with:
- Dark navy background (#0a1929)
- Coinbase blue accents (#0052ff)
- Glass morphism effects
- Smooth animations and transitions

## Learn More

- [Base Mini Apps Documentation](https://docs.base.org/mini-apps)
- [OnchainKit Documentation](https://onchainkit.xyz)
- [Farcaster Frame SDK](https://miniapps.farcaster.xyz)
