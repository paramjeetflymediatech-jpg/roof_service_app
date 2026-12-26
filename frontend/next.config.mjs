/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.magnific.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'mainstreet-roofing.ca',
      },
      {
        protocol: 'https',
        hostname: 'www.mainstreet-roofing.ca',
      },
      {
        protocol: 'https',
        hostname: 'api.mainstreet-roofing.ca',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
      },
    ],
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.mainstreet-roofing.ca',
          },
        ],
        destination: 'https://mainstreet-roofing.ca/:path*',
        permanent: true,
      },
      {
        source: '/solar',
        destination: '/services/solar-panels',
        permanent: true,
      },
      {
        source: '/services/roof',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/services/epdm',
        destination: '/services/epdm-roofing',
        permanent: true,
      },
      {
        source: '/services/torch-on-roofing',
        destination: '/services/torch-on',
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png|webp|avif|woff2|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 5000,
        aggregateTimeout: 2000,
        ignored: /node_modules/,
      };
    }
    return config;
  },
};

export default nextConfig;
