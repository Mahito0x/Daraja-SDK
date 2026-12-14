import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.0.100"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/((?!safi).*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/safi",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
      {
        source: "/safi/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/docs",
        destination: "/docs/sdk",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // SAFI homepage
      {
        source: "/safi",
        destination: "https://safi-chi-five.vercel.app/",
      },

      // SAFI nested routes (privacy, terms, etc.)
      {
        source: "/safi/:path*",
        destination: "https://safi-chi-five.vercel.app/safi/:path*",
      },
      // Maps /blog on your main site to the root (/) of your blog project
      // {
      //   source: "/blog",
      //   destination: "https://daraja-blog.vercel.app/",
      // },
      // // Maps /blog/[slug] on your main site to /[slug] on your blog project
      // {
      //   source: "/blog/:path*",
      //   destination: "https://daraja-blog.vercel.app/:path*",
      // },
      // PostHog
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  skipTrailingSlashRedirect: true,
  webpack(config) {
    if (process.env.NODE_ENV === "development") {
      // Fumadocs loads generated files by URL, which Webpack cannot track in its filesystem cache.
      config.cache = { type: "memory" };
    }

    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
    };
    config.output.environment = {
      ...config.output.environment,
      asyncFunction: true,
    };

    return config;
  },
};

export default withMDX(config);
