/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',

  images: {
    dangerouslyAllowSVG: true,
    // Recommended CSP for image responses when allowing SVGs
    // Ensure this CSP is compatible with all your image sources and other security needs.
    contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;", 
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5001',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '34.2.153.194',
        port: '5001',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/dashboard/alkali',
        permanent: true,
      },
    ];
  },
  webpack(config, { isServer }) {
    if (isServer) {
      // Exclude unnecessary database drivers from the server bundle
      config.externals.push('oracledb', 'pg-query-stream');
    }

    config.module.exprContextCritical = false;
    
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [
        {
          loader: '@dhiwise/component-tagger/nextLoader',
        },
      ],
    });
    return config;
  }
}

module.exports = nextConfig
 