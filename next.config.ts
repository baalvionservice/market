import type {NextConfig} from 'next';

const isDev = process.env.NODE_ENV === 'development';

const nextConfig: NextConfig = {
  /* High Performance Configuration */
  reactStrictMode: true,
  swcMinify: true,
  
  // Disable image optimization in dev to bypass processing overhead
  images: {
    unoptimized: isDev,
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },

  // Speed up builds/dev by disabling source maps in development
  productionBrowserSourceMaps: false,

  experimental: {
    // Optimize internal package imports for faster dev reloads and smaller production bundles
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      'recharts',
      '@radix-ui/react-icons',
      'date-fns',
    ],
  },

  compiler: {
    // Remove console logs in production for performance and security
    removeConsole: process.env.NODE_ENV === 'production',
  },

  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  async redirects() {
    return [
      {
        source: '/app',
        destination: '/app/home',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
