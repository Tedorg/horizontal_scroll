/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    // Widths offered in srcset (images are served by Contentful via a custom loader).
    deviceSizes: [640, 828, 1080, 1200, 1600, 1920, 2400],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
      },
    ],
  },
};
