/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Reduces double-rendering overhead of heavy clipboard inputs
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Server-side reverse proxy to bypass browser-level CORS and Coder preflight OPTIONS blocks
  async rewrites() {
    return [
      {
        source: '/_api/:path*',
        destination: 'http://localhost:8000/api/:path*', // Map internal port 3000 relative calls directly to local FastAPI port 8000
      },
    ]
  },
}

module.exports = nextConfig
