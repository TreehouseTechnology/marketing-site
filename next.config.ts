import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["next-mdx-remote"],
  ...(process.env.STATIC_EXPORT === "1" && {
    output: "export",
    images: { unoptimized: true },
  }),
};

export default nextConfig;
