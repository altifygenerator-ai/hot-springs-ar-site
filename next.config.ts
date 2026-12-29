import type { NextConfig } from "next";
import { publicEventRedirects } from "./src/lib/public-event-aliases";


const nextConfig: NextConfig = {
  async redirects() {
    return publicEventRedirects.map(({ alias, canonical }) => ({
      source: `/events/${alias}`,
      destination: `/events/${canonical}`,
      permanent: true,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
};

export default nextConfig;

