import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Lets a phone on the same Wi-Fi open the dev site (http://<your-PC-IP>:3000) with working JavaScript.
  // Without this, Next.js blocks dev scripts for other devices. Dev-only; has no effect in production.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The old "Get Involved" page now lives at /donate (volunteering → /contact).
  async redirects() {
    return [{ source: "/get-involved", destination: "/donate", permanent: true }];
  },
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
