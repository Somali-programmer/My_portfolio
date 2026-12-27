import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  allowedDevOrigins: [
    '**.run.app',
    '127.0.0.1',
  ],
  experimental: {
    reactDebugChannel: false,
  },
};

export default nextConfig;
