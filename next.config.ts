import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // better-sqlite3 ships a compiled native .node binary. Left to the default
  // bundler it can get mis-traced on serverless deploys (Vercel); marking it
  // external makes Next.js load it straight from node_modules at runtime and
  // copy the native binary alongside the function instead.
  serverExternalPackages: ["better-sqlite3"],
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
