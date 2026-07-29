import type { NextConfig } from "next";
import { EventEmitter } from "node:events";

// Increase default max listeners limit to prevent benign dev-server / HMR socket close warnings
EventEmitter.defaultMaxListeners = 25;

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;

