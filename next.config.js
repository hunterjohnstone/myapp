/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stops `next dev` writing an AGENTS.md file into the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
}

module.exports = nextConfig
