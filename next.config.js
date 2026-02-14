/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for GoDaddy cPanel deployment
  output: 'export',
  
  // Required for proper routing on Apache servers (GoDaddy)
  trailingSlash: true,
  
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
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
