// Vercel sets process.env.VERCEL automatically — use it to switch between
// static export (GoDaddy/cPanel production) and full Next.js (Vercel demo,
// needed so the lead-submission API routes work).
const isVercel = !!process.env.VERCEL;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GoDaddy cPanel deployment (production). Skipped on Vercel
  // so API routes (lead emails) keep working there.
  ...(isVercel ? {} : { output: 'export' }),

  // Required for proper routing on Apache servers (GoDaddy)
  trailingSlash: true,
  
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Skip lint/type-check at build time — already validated locally/in CI,
  // and the deploy targets (small droplet) don't have the memory for it.
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },

  images: {
    unoptimized: true, // Required for static export
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'http',
        hostname: 'cjrealestae.zedev.website',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
    ],
    formats: ['image/webp', 'image/avif'],
  },
  
  // Experimental features for better performance
  experimental: {
    optimizePackageImports: ['@/components', '@/lib'],
  },
  
  // Note: headers() is not supported in static export
};

module.exports = nextConfig;
