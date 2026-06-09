import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [{
      hostname: 'fakeapi.net',
      protocol: 'https',
      port:''
    }]
  }
};

export default nextConfig;
