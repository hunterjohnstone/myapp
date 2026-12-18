const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')

/** @type {(phase: string) => import('next').NextConfig} */
module.exports = (phase) => ({
  // Builds the site to plain files in out/, so any file host can serve it.
  output: 'export',
  // `.dev.tsx` pages only exist while developing. See ShareCard.tsx.
  pageExtensions:
    phase === PHASE_DEVELOPMENT_SERVER ? ['dev.tsx', 'tsx', 'ts'] : ['tsx', 'ts'],
  images: {
    // Nothing can resize images on request, so scripts/images.mjs makes a copy
    // of each project screenshot at these widths before the site starts or builds.
    loader: 'custom',
    loaderFile: './src/app/imageLoader.ts',
    imageSizes: [384],
    deviceSizes: [640, 750, 1080, 1440, 1920],
  },
  // Stops `next dev` writing an AGENTS.md file into the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
})
