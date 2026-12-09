import type { MetadataRoute } from "next";

// ==========================================
// SEARCH ENGINE CRAWLER CONFIGURATION
//
// Controls which areas of my portfolio
// search engines are allowed to crawl.
//
// Next.js automatically converts this
// file into robots.txt.
// ==========================================

export default function robots(): MetadataRoute.Robots {

  return {

    // ======================================
    // SEARCH ENGINE PERMISSIONS
    // ======================================

    rules: {

      // Applies to all search engine crawlers.
      userAgent: "*",

      // Allows crawling of public pages.
      allow: "/",

      // Prevents compliant crawlers from
      // crawling backend API routes.
      disallow: "/api/",

    },

    // ======================================
    // WEBSITE SITEMAP LOCATION
    // Tells search engines where to find
    // the list of my public website pages.
    // ======================================

    sitemap: "https://www.josephbeardsley.com/sitemap.xml",

  };
}
