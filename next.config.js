/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/contact', destination: '/#contact', permanent: false },
      { source: '/projects', destination: '/#projects', permanent: false },
      {
        source: '/projects/elementary-math',
        destination: '/projects/gmath',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
