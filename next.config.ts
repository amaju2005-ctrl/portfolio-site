import type { NextConfig } from 'next';

import { PROFILE_LINKS, PROJECT_LINKS } from './app/site-config';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/pal', destination: PROJECT_LINKS.pal, permanent: true },
      {
        source: '/homeplate',
        destination: PROJECT_LINKS.homeplate,
        permanent: true,
      },
      {
        source: '/buddy-up',
        destination: PROJECT_LINKS.buddyUp,
        permanent: true,
      },
      { source: '/twenty', destination: PROJECT_LINKS.twenty, permanent: true },
      {
        source: '/writing',
        destination: PROFILE_LINKS.substack,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
