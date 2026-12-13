import { SITE_URL } from "@/lib/contentful";

export default function sitemap() {
  return [
    { url: `${SITE_URL}/journal`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/work`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/info`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/glossary`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
