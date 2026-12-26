import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  allowedDevOrigins: [
    '*.run.app',
    'localhost',
    '127.0.0.1',
  ],
};

export default nextConfig;
