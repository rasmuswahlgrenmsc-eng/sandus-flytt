import type { NextConfig } from "next";

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval';
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https://maps.google.com https://*.google.com https://*.googleapis.com;
  font-src 'self' data:;
  frame-src 'self' https://maps.google.com https://*.google.com;
  connect-src 'self' https://maps.google.com https://*.google.com https://*.googleapis.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`.replace(/\s{2,}/g, " ").trim();

interface CustomNextConfig extends NextConfig {
  experimental?: {
    viewTransition?: boolean;
  };
}

const nextConfig: CustomNextConfig = {
  experimental: {
    viewTransition: true,
  },
  headers: async () => {
    return [{
      source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      headers: [
        { key: "Content-Security-Policy", value: cspHeader },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
      ],
    }];
  },
};

export default nextConfig;
