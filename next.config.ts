import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Next solo deja pasar /_next desde localhost. 127.0.0.1 es el mismo servidor
  // y, si queda afuera, la página de desarrollo se pinta pero no se hidrata.
  allowedDevOrigins: ['127.0.0.1'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'sydurcrkrjfpukwtampi.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig
