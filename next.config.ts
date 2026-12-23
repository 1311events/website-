import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.39"],
  async redirects() {
    /* Old WordPress URLs → new site (helps Google replace stale results) */
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/about-us/", destination: "/about", permanent: true },
      { source: "/about-us/:path*", destination: "/about", permanent: true },
      { source: "/equipment-rentals", destination: "/inventory", permanent: true },
      { source: "/equipment-rentals/", destination: "/inventory", permanent: true },
      { source: "/equipment-rentals/:path*", destination: "/inventory", permanent: true },
      { source: "/labor-services", destination: "/services", permanent: true },
      { source: "/labor-services/", destination: "/services", permanent: true },
      { source: "/labor-services/:path*", destination: "/services", permanent: true },
      { source: "/memoirs", destination: "https://memoirshawaii.com", permanent: true },
      { source: "/memoirs/", destination: "https://memoirshawaii.com", permanent: true },
      { source: "/memoirs/:path*", destination: "https://memoirshawaii.com", permanent: true },
      { source: "/food-beverage", destination: "/seafood", permanent: true },
      { source: "/food-beverage/:path*", destination: "/seafood", permanent: true },
      { source: "/caviar", destination: "https://memoirshawaii.com", permanent: false },
      { source: "/order-caviar", destination: "https://memoirshawaii.com", permanent: false },
      { source: "/journal", destination: "/blog", permanent: true },
      { source: "/journal/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [256, 384, 640, 750, 828],
    minimumCacheTTL: 60,
    // Cap disk cache to avoid unbounded growth on Railway's ephemeral filesystem.
    maximumDiskCacheSize: 50 * 1024 * 1024,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
