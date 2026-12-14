/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/swimming/18m/comparison.html', destination: '/swimming/18m/compare', permanent: false }
    ]
  }
}

export default nextConfig
