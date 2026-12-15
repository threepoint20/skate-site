import type { NextConfig } from "next";

// 網站正式網址：優先使用 NEXT_PUBLIC_SITE_URL，其次使用 Vercel 的正式網域
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const isDev = process.env.NODE_ENV === "development";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // CSP 第一階段：限制資源來源（script 僅允許同源；inline script 仍需 'unsafe-inline'，
  // 完整移除需配合 nonce + strict-dynamic，另行評估）。YouTube iframe 為文章嵌入功能所需。
  {
    key: "Content-Security-Policy",
    // 開發模式需 'unsafe-eval' 與 ws: 供 HMR 使用，正式環境不放行
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline'" +
      (isDev ? " 'unsafe-eval'" : "") +
      "; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self'" +
      (isDev ? " ws:" : "") +
      "; media-src 'self' blob: https:; worker-src 'self' blob:; manifest-src 'self'; frame-src https://www.youtube.com https://www.youtube-nocookie.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
];

const nextConfig: NextConfig = {
  // 產生 standalone 輸出（.next/standalone），供 Docker / NAS 自架部署使用；Vercel 會忽略此設定
  output: 'standalone',
  experimental: {
    agentUpgrade: 'security',
  },
  env: {
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  // 外部套件配置
  serverExternalPackages: ['@neondatabase/serverless', 'isomorphic-dompurify', 'jsdom'],
  // 圖片最佳化配置
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
