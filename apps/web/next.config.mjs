/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stop `next dev` from adding an AGENTS.md file to the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
