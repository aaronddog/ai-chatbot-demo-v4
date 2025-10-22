import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    ppr: true,
    turbo: {
      resolveAlias: {
        'graphql/language/visitor': './lib/stubs/graphql.js',
        'graphql/language/printer': './lib/stubs/graphql.js',
        'graphql/utilities': './lib/stubs/graphql.js',
      },
    }
  },
  images: {
    remotePatterns: [
      {
        hostname: "avatar.vercel.sh",
      },
    ],
  },
  serverExternalPackages: ["ai"],
};

export default nextConfig;
