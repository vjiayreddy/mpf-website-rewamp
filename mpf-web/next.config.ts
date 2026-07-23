import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mpf-public-data.s3.ap-south-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "images.myperfectfit.co.in",
      },
      {
        protocol: "https",
        hostname: "dsdi4dt428hzp.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "api3.myperfectfit.co.in",
      },
    ],
  },
};

export default nextConfig;
