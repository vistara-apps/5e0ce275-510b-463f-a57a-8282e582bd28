import type { Metadata } from 'next'
import { Providers } from './components/Providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'MintQuest NFT Curator',
  description: 'Socialized NFT discovery and curation on Base, powered by Farcaster',
  openGraph: {
    title: 'MintQuest NFT Curator',
    description: 'Discover, curate, and interact with valuable NFTs on Base',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
