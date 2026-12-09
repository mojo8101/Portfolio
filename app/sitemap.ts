import type { MetadataRoute } from "next";

// ==========================================
// WEBSITE SITEMAP
// Helps Google discover my portfolio pages.
// ==========================================

export default function sitemap(): MetadataRoute.Sitemap {

  // Replace with my official custom domain.
  const baseUrl = "https://www.josephbeardsley.com";

  return [
    // Home page
    {
      url: baseUrl,
    },

    // About Me page
    {
      url: `${baseUrl}/about`,
    },

    // Contact page
    {
      url: `${baseUrl}/contact`,
    },
  ];
}
