import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't let `next dev` write managed blocks into AGENTS.md.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    // Each language has its own root layout, so unmatched URLs need app/global-not-found.tsx.
    globalNotFound: true,
  },
  // Inlined in server and client bundles, so both hydrate with the same value.
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  // Pin the workspace root: a stray lockfile in a parent folder would otherwise
  // be picked as the root by Turbopack and file tracing.
  turbopack: {
    root: process.cwd(),
  },
  outputFileTracingRoot: process.cwd(),
  images: {
    // AVIF first for browsers that accept it; WebP as the fallback.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
