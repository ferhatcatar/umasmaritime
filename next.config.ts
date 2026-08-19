import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Next.js'in otomatik AGENTS.md / CLAUDE.md uretmesi kapali
  agentRules: false,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // Kok adres varsayilan dile yonlendirilir (rapor: TR/EN esit yapida)
      { source: '/', destination: '/tr', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default nextConfig
