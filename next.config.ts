import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportación estática (HTML/JS/CSS) para empaquetar como app con Capacitor
  output: 'export',
  reactCompiler: true,
  // Capacitor sirve archivos estáticos: el optimizador de imágenes de Next no aplica
  images: { unoptimized: true },
};

export default nextConfig;
