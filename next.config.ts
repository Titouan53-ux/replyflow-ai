import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Evite le warning de racine Turbopack quand plusieurs lockfiles existent sur la machine.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
