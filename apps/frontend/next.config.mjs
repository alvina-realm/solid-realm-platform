const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL;
if (!mediaUrl) {
  throw new Error(
    'NEXT_PUBLIC_MEDIA_URL is required: set it to the public URL of the R2 bucket.',
  );
}
const { protocol, hostname, pathname } = new URL(mediaUrl);

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: protocol.replace(':', ''),
        hostname,
        pathname: `${pathname.replace(/\/$/, '')}/**`,
      },
    ],
  },
};

export default nextConfig;
