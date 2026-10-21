import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Hide the floating Next.js dev badge that sat over the bottom-left of every page
  devIndicators: false,
  partialPrefetching: true,
  images: {
    // Serve every photo at high quality (the default is 75)
    qualities: [90],
    // Fewer generated variants = fewer Vercel image transformations and less cache storage.
    // These four widths cover phone, tablet, laptop and full-HD layouts on this site.
    deviceSizes: [640, 1080, 1440, 1920],
    imageSizes: [160, 384],
    // Source photos never change between deploys, so keep optimized copies for 31 days
    minimumCacheTTL: 2678400,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Keep old WordPress URLs working
    return [
      { source: "/services", destination: "/services/chef-or-catering-menu", permanent: true },
      { source: "/welcome", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
