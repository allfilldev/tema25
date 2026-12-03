import type { NextConfig } from 'next'

const cache = [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }]

const nextConfig: NextConfig = {
  poweredByHeader: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],
  },
  async headers() {
    return [
      { source: '/video/:path*', headers: cache },
      { source: '/images/:path*', headers: cache },
    ]
  },
}

export default nextConfig
