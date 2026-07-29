import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this app -- without it, Next.js gets confused
  // by the sibling lockfiles in the mobile app and the parent Downloads folder.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
