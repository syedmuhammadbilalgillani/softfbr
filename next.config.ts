import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: cacheComponents and partialPrefetching are not supported with it,
  // and there is no server to optimize images.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  output: "export",
};

export default nextConfig;
