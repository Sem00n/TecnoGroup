/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },

  allowedDevOrigins: ['127.0.0.1'],

  async redirects() {
    return [
      // The old six-technology overview was replaced by the machines page.
      { source: '/technologies', destination: '/products', permanent: true },
    ]
  },
}

export default nextConfig