import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: "/mnmlts",
  assetPrefix: "/mnmlts/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
