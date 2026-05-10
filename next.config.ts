import type { NextConfig } from "next";

const repo = "choaaaa-web";
const isProd = process.env.NODE_ENV === "production";
const isCI = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isProd && isCI ? `/${repo}` : "",
  assetPrefix: isProd && isCI ? `/${repo}/` : "",
};

export default nextConfig;
