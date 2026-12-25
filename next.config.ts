import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const google = "https://www.googletagmanager.com https://*.google-analytics.com";

// What a page may load and send, and where. The pages are static files, so they cannot carry a
// nonce for each visit, and Next.js needs 'unsafe-inline' for its own scripts. Google's hosts are
// the ones it lists for Analytics without advertising.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: ${google}`,
  `connect-src 'self' ${google} https://*.google.com`,
  "frame-src https://www.googletagmanager.com",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },
  turbopack: {
    rules: {
      "**/@phosphor-icons/react/dist/defs/*.js": { loaders: ["./scripts/icon-weights.js"] },
    },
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
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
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
