import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isGithubPages ? { output: "export", trailingSlash: true } : {}),
  basePath: isGithubPages ? repoBasePath : "",
  assetPrefix: isGithubPages && repoBasePath ? repoBasePath : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
