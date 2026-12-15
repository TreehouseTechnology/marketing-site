import type { NextConfig } from "next";
import { z } from "zod";

const isStaticExport = z
  .stringbool({
    truthy: ["true", "yes", "on", "1"],
    falsy: ["false", "no", "off", "0"],
    error: "Invalid STATIC_EXPORT value. Use true/yes/on/1 or false/no/off/0.",
  })
  .parse(process.env.STATIC_EXPORT?.trim() || "false");

const nextConfig: NextConfig = {
  transpilePackages: ["next-mdx-remote"],
};

if (isStaticExport) {
  nextConfig.output = "export";
  nextConfig.images = { unoptimized: true };
}

export default nextConfig;
