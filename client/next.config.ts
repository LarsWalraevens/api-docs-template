import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces a self-contained build in .next/standalone (handy for Docker).
  // Remove this line if you deploy to Vercel or a similar platform only.
  output: "standalone",
};

export default nextConfig;
