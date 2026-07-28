/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // plain <img> tags + files in /public keep parity with the static build
  images: { unoptimized: true },
  // load Google Fonts client-side (like the static site) instead of at build time
  optimizeFonts: false,
};
export default nextConfig;
