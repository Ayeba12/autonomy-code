import type { NextConfig } from "next";

/**
 * Allow next/image to serve media from the headless WordPress host.
 * Dev entries are hardcoded (any local port — LocalWP assigns them);
 * the env-derived entry covers the hosted WordPress in production.
 */
const wpHost = process.env.WORDPRESS_API_URL
  ? new URL(process.env.WORDPRESS_API_URL)
  : null;

const remoteWpPattern =
  wpHost && !["localhost", "127.0.0.1"].includes(wpHost.hostname)
    ? [
        {
          protocol: (wpHost.protocol === "https:" ? "https" : "http") as
            | "https"
            | "http",
          hostname: wpHost.hostname,
          ...(wpHost.port ? { port: wpHost.port } : {}),
        },
      ]
    : [];

const nextConfig: NextConfig = {
  /** The Ownership Scan became The Autonomy Compass (30 Sept 2026). */
  async redirects() {
    return [
      { source: "/ownership-scan", destination: "/autonomy-compass", permanent: true },
      // "Pillar Intensive" was retired as a duplicate name (handover, 1 Oct 2026).
      { source: "/services/pillar-intensive", destination: "/services/claim-intensive", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
      { protocol: "https", hostname: "cms.theautonomycode.com" },
      // In Conversation thumbnails: YouTube CDN + Spotify cover art.
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "**.scdn.co" },
      { protocol: "https", hostname: "**.spotifycdn.com" },
      ...remoteWpPattern,
    ],
    // Next 16 blocks optimizing images from private IPs (SSRF guard).
    // LocalWP serves media from localhost, so allow it ONLY while the
    // WordPress host is local; a hosted WP (production) turns this off.
    dangerouslyAllowLocalIP:
      !wpHost || ["localhost", "127.0.0.1"].includes(wpHost.hostname),
    // Vercel Hobby shares 5,000 image transformations a month across all
    // the owner's sites. Each (source image × width × quality × format) is
    // one transformation on a cache miss and again whenever the copy expires,
    // so: keep copies longer, and offer fewer widths, one quality, one format.
    //
    // A copy lives for the larger of this and the source's own max-age.
    // Measured 4 Dec 2026: cms.theautonomycode.com sends max-age=31536000
    // (1 year) for .jpg but 2592000 (30 days) for .webp uploads, Spotify art
    // (*.spotifycdn.com) max-age=15780000 (~6 months), i.ytimg.com only
    // max-age=7200 (2 hours), and local /public files none. 31 days stops
    // YouTube thumbnails and local images re-transforming every 4 hours
    // (the default).
    minimumCacheTTL: 2678400, // 31 days
    // Full-width / vw images. Drops 750, 2048 and 3840 from the default.
    deviceSizes: [640, 828, 1080, 1200, 1920],
    // Small and fixed-width images, checked against every `sizes` value and
    // fixed `width` in src/ at 1x and 2x:
    //   96  → 44–48px thumbs and avatars (1x and 2x in one copy), 88/96px icons
    //   256 → 112–140px cards, 180px article thumbs, 2x of 96px
    //   384 → 245–380px cards and portraits at 1x
    //   640+ (deviceSizes) → 2x of anything over 192px
    imageSizes: [96, 256, 384],
    formats: ["image/webp"],
    // No <Image> sets `quality`, so everything uses the default 75.
    qualities: [75],
  },
};

export default nextConfig;
