import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Re-optimize immediately when a source file in /public changes during
    // development (the default 4h TTL serves stale images at the same URL).
    minimumCacheTTL: process.env.NODE_ENV === "development" ? 0 : 14400,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
