import type { NextConfig } from 'next';

// When GITHUB_PAGES=1 the app is exported as static files for a project
// pages site: assets live under /aurel-skincare.
const basePath = process.env.GITHUB_PAGES === '1' ? '/aurel-skincare' : '';

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  ...(basePath
    ? {
        output: 'export' as const,
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
