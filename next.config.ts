import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  // Acesso ao dev server via Tailscale (sem isso o Next bloqueia /_next/* e a página não hidrata).
  allowedDevOrigins: ["100.113.113.100"],
  // standalone é para o Docker; na Vercel conflita com o adaptador da plataforma (ENOENT next-server.js.nft.json).
  output: process.env.VERCEL ? undefined : "standalone",
  poweredByHeader: false,
  // CSP fica de fora de propósito: precisa de nonce/Report-Only avaliados contra cache estático e futuros GTM/GA4/Pixel.
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
