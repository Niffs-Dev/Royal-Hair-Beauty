import type { NextConfig } from "next";
import { STORE_URL } from "./lib/store";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // The products page was replaced by the online store; send old links there.
  async redirects() {
    return [
      {
        source: "/products",
        destination: STORE_URL,
        permanent: false,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
