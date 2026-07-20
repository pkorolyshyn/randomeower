/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    // The Cloudinary cloud name is a public identifier, not a credential — it
    // appears in every delivered image URL. Defaulting it here lets the
    // frontend run locally with zero configuration; forks serving their own
    // assets override it via NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME.
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME:
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "dxdaam74i",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.themoviedb.org",
      },
    ],
  },
};

module.exports = nextConfig;
