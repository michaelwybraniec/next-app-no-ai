import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Ensure Next resolves modules (like `@import "tailwindcss"`) from THIS project,
  // not an inferred monorepo/workspace root above it.
  outputFileTracingRoot: path.resolve(__dirname),
  turbopack: {
    // Prevent Next.js from inferring the wrong workspace root when multiple lockfiles exist.
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
