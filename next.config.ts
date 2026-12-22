import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    globalNotFound: true,
  },
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  // Pin the root: otherwise a lockfile in a parent folder is picked as the workspace root.
  turbopack: {
    root: process.cwd(),
  },
  outputFileTracingRoot: process.cwd(),
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
