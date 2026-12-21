import type { NextConfig } from 'next';

// Sitio 100% estático: `next build` genera `out/`, que Capacitor empaqueta dentro del APK/AAB.
// Sin servidor, sin rutas API, sin middleware (decisiones/0003).
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
