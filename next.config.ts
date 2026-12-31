import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Turbopack resolve aliases for packages with export maps it can't resolve
  turbopack: {
    resolveAlias: {
      dialkit: "dialkit/dist/index.js",
      "dialkit/styles.css": "dialkit/dist/styles.css",
    },
  },
};

export default nextConfig;
