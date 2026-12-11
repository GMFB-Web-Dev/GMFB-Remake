import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Resolve canonical metadata/redirects before streaming any page shell.
  htmlLimitedBots: /.*/,
  async headers() {
    return process.env.VERCEL_ENV === "preview" || process.env.SITE_NOINDEX === "true"
      ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
      : [];
  },
  images: {
    remotePatterns: [...new Set([process.env.PAYLOAD_BLOG_API_URL, process.env.PAYLOAD_MEDIA_ORIGIN].filter((value): value is string => Boolean(value)).map(value => new URL(value).origin))].filter(origin => origin.startsWith("https://")).map(origin => new URL(`${origin}/**`)),
    qualities: [75, 90],
    // Optimized photographs have content-hashed URLs, so cached versions stay valid.
    minimumCacheTTL: 2678400,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
