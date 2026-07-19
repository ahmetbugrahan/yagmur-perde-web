import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const repositoryName = "yagmur-perde-web";

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages projects are served below /<repository-name>.
  // Cloudflare Pages and local development continue to use the site root.
  basePath: isGitHubPages ? `/${repositoryName}` : "",
  env: {
    NEXT_PUBLIC_ASSET_PREFIX: isGitHubPages ? `/${repositoryName}` : "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
