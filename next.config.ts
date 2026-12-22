import type { NextConfig } from "next";

// `cacheComponents` is deliberately off. Every screen here is a client-side
// simulation with no server data to cache, and that mode keeps visited routes
// alive in the background, which would leave old lab runs and room
// subscriptions hanging around on low-memory Chromebooks.
const nextConfig: NextConfig = {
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
