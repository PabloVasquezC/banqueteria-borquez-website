/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    qualities: [25, 50, 75, 90],
  },
  async redirects() {
    return [{ source: '/galeria', destination: '/#fotos', permanent: false }]
  },
}

export default nextConfig
