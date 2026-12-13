/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    // Widths offered in srcset (images are served by Contentful via a custom loader).
    // Kept few on purpose: each width is a separate Contentful variant that is slow (1-2 s) until cached.
    deviceSizes: [828, 1200, 1920, 2400],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
      },
    ],
  },
};
