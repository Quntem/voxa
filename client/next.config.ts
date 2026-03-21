import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  rewrites: async () => {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:3000/api/:path*",
      },
      {
        source: "/assets/:path*",
        destination: "http://localhost:3000/assets/:path*",
      },
    ]

  }
};

export default nextConfig;
