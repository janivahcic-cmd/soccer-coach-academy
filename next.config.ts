import type { NextConfig } from "next";

// STATIC_EXPORT=1 → statični izvoz v mapo out/ (osnova za objavo kot artifakt).
const nextConfig: NextConfig = {
  ...(process.env.STATIC_EXPORT ? { output: "export" as const } : {}),
};

export default nextConfig;
