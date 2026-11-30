/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  experimental: {
    webpackBuildWorker: false,
  },
};

module.exports = nextConfig;
