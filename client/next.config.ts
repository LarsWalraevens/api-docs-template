import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build a fully static site into `out/`: host it on any static host (Vercel, Netlify, GitHub Pages, S3, ...).
  output: "export",
  // Hosting in a sub-folder, e.g. a GitHub Pages project site at user.github.io/my-repo? Uncomment:
  // basePath: "/my-repo",
};

export default nextConfig;
