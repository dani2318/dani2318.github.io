import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.GITHUB_PAGES ? 'export' : 'standalone',
  basePath: process.env.BASE_PATH || ''
};

export default nextConfig;
