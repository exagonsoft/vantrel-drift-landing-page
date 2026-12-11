import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The site is fully static — export plain HTML/CSS/JS with `next build`.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
