import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Statik export yaparken Next.js'in kendi resim optimizasyonunu kapatmamız gerekir.
  },
};

export default nextConfig;