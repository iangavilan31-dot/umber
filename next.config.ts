import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the on-screen dev indicator out of QA screenshots / the corner of the UI.
  devIndicators: false,
};

export default nextConfig;
