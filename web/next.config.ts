import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow SVG and common image formats
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
