/** @type {import('next').NextConfig} */
const nextConfig = {
  // The healthcare site moved from /healthcare to the front page. Old links keep working.
  async redirects() {
    return [
      { source: '/healthcare', destination: '/', permanent: false },
      { source: '/healthcare/:path*', destination: '/:path*', permanent: false },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
    ],
  },
}

export default nextConfig
