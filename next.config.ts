import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },
  async redirects() {
    return [
      {
        // Consolidate all ranking signals on the www host (GSC shows both
        // hosts indexed). Localhost dev is unaffected by the host condition.
        // sw.js is excluded: a 308 on the service-worker script would break
        // SW updates for browsers that registered it on the apex origin.
        source: "/:path((?!sw\\.js).*)",
        has: [{ type: "host", value: "eabyggdetalj.se" }],
        destination: "https://www.eabyggdetalj.se/:path",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
