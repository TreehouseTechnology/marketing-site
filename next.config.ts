import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  transpilePackages: ["next-mdx-remote"],
};

if (isStaticExport) {
  nextConfig.output = "export";
  nextConfig.images = { unoptimized: true };
}

export default nextConfig;
