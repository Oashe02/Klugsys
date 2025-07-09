// next.config.js

import createNextIntlPlugin from "next-intl/plugin";
const withNextIntl = createNextIntlPlugin();
const nextConfig = {
  trailingSlash: true,
  experimental: {
    staleTimes: {
      dynamic: 10,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mypubblicbucket.s3.ap-south-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "d33609liqwio9r.cloudfront.net",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
