/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // This app is rewritten in under MAIN-VERCEL-URL/mumbai (see the main
  // SUNKOOL project's next.config.ts). Without assetPrefix its JS/CSS/fonts
  // resolve to /_next/... on whatever origin proxies it, colliding with
  // that origin's own build. images.path repoints the image optimizer
  // endpoint the same way, since assetPrefix alone doesn't cover it.
  assetPrefix: "/mumbai",
  images: {
    qualities: [75, 90, 100],
    path: "/mumbai/_next/image",
  },
};

export default nextConfig;
