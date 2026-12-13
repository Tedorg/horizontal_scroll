import { SITE_URL } from "@/lib/contentful";

// Allow all crawlers, including AI assistants (GPTBot, ClaudeBot, PerplexityBot, ...).
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
