import type { NextConfig } from "next";

// GitHub Pages(?„ë¡œ?íŠ¸ ?¬ì´????/<?€?¥ì†Œëª? ?˜ìœ„ ê²½ë¡œë¡??œë¹„?¤ë©?ˆë‹¤.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
