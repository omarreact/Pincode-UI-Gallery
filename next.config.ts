import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static designs live in public/d/<slug>/index.html. Next.js does not serve
  // directory index files from /public, so map "/d/<path>/" to its index.html.
  trailingSlash: true,
  async rewrites() {
    return {
      afterFiles: [
        { source: "/d/:path*/", destination: "/d/:path*/index.html" },
        { source: "/starter/", destination: "/starter/index.html" },
      ],
      beforeFiles: [],
      fallback: [],
    };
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
