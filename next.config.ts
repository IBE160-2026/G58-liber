import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // PGlite loads its WebAssembly and data files at runtime, so Node.js must
  // load it from node_modules instead of the server bundle (AD-3).
  serverExternalPackages: ['@electric-sql/pglite'],
};

export default nextConfig;
