import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Inline the app's single stylesheet into the HTML so it no longer blocks
    // first paint (production app-router only).
    inlineCss: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Re-optimize immediately when a source file in /public changes during
    // development (the default 4h TTL serves stale images at the same URL).
    minimumCacheTTL: process.env.NODE_ENV === "development" ? 0 : 14400,
    // Add candidates for the About portrait: 420px (mobile at ~1.75 DPR) and
    // 480px (mobile at 2 DPR), so browsers don't jump from 384w to 640w.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 420, 480],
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
