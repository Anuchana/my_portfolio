/**
 * Site-wide SEO constants. Set NEXT_PUBLIC_SITE_URL in your deployment
 * environment to your real production origin (no trailing slash).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shavinda.dev"
).replace(/\/+$/, "");

export const siteName = "Shavinda";

export const siteTitle = "Shavinda | Computer Science Undergraduate";

export const siteDescription =
  "Portfolio of Shavinda, a Computer Science and Engineering undergraduate at the University of Moratuwa. Explore projects, experience, education, and ways to get in touch.";
