/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for GoDaddy cPanel
  output: 'export',
  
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
  // Note: headers() is not supported in static export
};

module.exports = nextConfig;
