import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'opengraph.githubassets.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/favicon.ico',
        destination: '/icon',
        permanent: false,
      },
      {
        source: '/apple-touch-icon.png',
        destination: '/images/logo.png',
        permanent: false,
      },
      {
        source: '/cv/Melese-Muche-CV.pdf',
        destination: '/api/resumes/software-engineer',
        permanent: false,
      },
      {
        source: '/cv',
        destination: '/resume',
        permanent: false,
      },
      {
        source: '/home',
        destination: '/',
        permanent: false,
      },
      {
        source: '/login',
        destination: '/resume',
        permanent: false,
      },
      {
        source: '/admin',
        destination: '/',
        permanent: false,
      },
      {
        source: '/privacy',
        destination: '/contact',
        permanent: false,
      },
      {
        source: '/projects/delivery-system',
        destination: '/projects/berry-delivery-system',
        permanent: false,
      },
      {
        source: '/projects/social-media-dashboard',
        destination: '/projects',
        permanent: false,
      },
      {
        source: '/projects/pharmacy-management-system',
        destination: '/projects',
        permanent: false,
      },
    ];
  },
  async headers() {
    const allowedOrigin = process.env.ALLOWED_ORIGIN?.trim() || '*';
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: allowedOrigin },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
