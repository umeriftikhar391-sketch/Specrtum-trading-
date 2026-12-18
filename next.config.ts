import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
    formats: ['image/avif', 'image/webp'],
  },
  // Pages removed at the client's request: send old links somewhere useful
  async redirects() {
    return [
      { source: '/gallery', destination: '/films', permanent: true },
      { source: '/films/series-150', destination: '/films/paint-protection-film', permanent: true },
    ]
  },
}

export default nextConfig
