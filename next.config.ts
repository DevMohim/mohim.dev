import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported (typically 30–50% smaller than WebP) with a
    // WebP fallback. Optimised variants are cached for 31 days, so the extra
    // encode cost is paid once per size instead of once per visit.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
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
