import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // PGlite loads its WebAssembly and data files at runtime, so Node.js must
  // load it from node_modules instead of the server bundle (AD-3).
  serverExternalPackages: ['@electric-sql/pglite'],
  // AVIF halves the pictures on a phone, which the LCP limit of 2.5 s needs (NFR-1).
  images: { formats: ['image/avif', 'image/webp'] },
};

export default nextConfig;
