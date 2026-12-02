import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Rendering optimizations; change only when the production host supports the chosen features.
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
