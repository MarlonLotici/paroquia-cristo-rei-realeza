import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Mídia enviada pela secretaria via Strapi (dev)
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      // Produção: ajuste o hostname do Strapi ao publicar
      {
        protocol: "https",
        hostname: "**.up.railway.app",
        pathname: "/uploads/**",
      },
      // Thumbnails de vídeos do YouTube
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
};

export default nextConfig;
