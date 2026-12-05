/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/overig', destination: '/overige-diensten', permanent: true },
      // only the old page URLs; images in /public/overig must keep working
      { source: '/overig/vloerverwarming', destination: '/vloerverwarming', permanent: true },
      { source: '/overig/tegelen', destination: '/tegelen', permanent: true },
      { source: '/overig/egaliseren', destination: '/egaliseren', permanent: true },
      { source: '/overig/gietvloeren', destination: '/gietvloeren', permanent: true },
      { source: '/overig/natuursteen-behandelen', destination: '/natuursteen-behandelen', permanent: true },
      { source: '/overig/opslag', destination: '/opslag', permanent: true },
      { source: '/overig/vloer-verwijderen', destination: '/vloer-verwijderen', permanent: true },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'greenteam-calculator.s3.eu-central-1.amazonaws.com',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
