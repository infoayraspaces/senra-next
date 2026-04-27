import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/senra-next',
  assetPrefix: '/senra-next',
  env: {
    NEXT_PUBLIC_BASE_PATH: '/senra-next',
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
