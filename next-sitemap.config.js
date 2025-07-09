module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  generateIndexSitemap: false,
  generateRobotsTxt: true,
  sitemapSize: 5000,
  autoLastmod: true,
  priority: 0.7,
  changefreq: "monthly",

  additionalPaths: async () => [
    {
      loc: "/en",
      priority: 1.0,
      changefreq: "monthly",
    },
    {
      loc: "/ar",
      priority: 1.0,
      changefreq: "monthly",
    },
    {
      loc: "/en/about-us",
      priority: 0.9,
      changefreq: "monthly",
    },
    {
      loc: "/ar/about-us",
      priority: 0.9,
      changefreq: "monthly",
    },
  ],

  transform: async (_, loc) => {
    if (loc.startsWith("/en/blog/") || loc.startsWith("/ar/blog/")) {
      return {
        loc,
        changefreq: "weekly",
        priority: 0.8,
        lastmod: new Date().toISOString(),
      };
    }
    return {
      loc,
      changefreq: "monthly",
      priority: 0.7,
      lastmod: new Date().toISOString(),
    };
  },

  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
};
