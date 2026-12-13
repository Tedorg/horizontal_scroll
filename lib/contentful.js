import "server-only";
import { cache } from "react";
import { createClient } from "contentful";

export const SITE_URL = "https://www.andrearueeger.ch";
export const SITE_NAME = "Andrea Rüeger Urushi";

// Contact details for structured data (JSON-LD). Keep in sync with the info text in Contentful.
export const CONTACT_EMAIL = "info@andrearueeger.ch";
export const CITY = "St. Gallen";

// Page-level openGraph replaces the layout's instead of merging, so every page spreads this in.
export const BASE_OG = { type: "website", siteName: SITE_NAME, locale: "en" };

const client = createClient({
  space: process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID,
  accessToken: process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN,
});

// cache() dedupes calls within one render, so a page and its generateMetadata share a fetch.

/** Journal / work entries, each with an `images` array. */
export const getGalleryEntries = cache(async (contentType) => {
  const entries = await client.getEntries({ content_type: contentType, order: "fields.order" });
  return entries.items.map((entry) => {
    const images = entry.fields.media || entry.fields.images || [];
    return { ...entry, images: Array.isArray(images) ? images : [images] };
  });
});

/** Raw text field of the first entry of a single-entry content type (info, glossary). */
export const getSingleText = cache(async (contentType, field) => {
  const entries = await client.getEntries({ content_type: contentType });
  return entries.items[0]?.fields[field] ?? "";
});

/** Menu items + info welcome text for the shared layout. */
export const getLayoutContent = cache(async () => {
  try {
    const [menuData, infoData] = await Promise.all([
      client.getContentTypes(),
      client.getEntries({ content_type: "info" }),
    ]);
    return {
      content: menuData.items.map((item) => ({ sys: { id: item.sys.id }, name: item.name })),
      infoContent: infoData.items[0]
        ? { welcomeText: infoData.items[0].fields.welcomeText ?? "" }
        : null,
    };
  } catch (error) {
    console.error("Error fetching Contentful data:", error);
    return { content: [], infoContent: null };
  }
});

/** Absolute Contentful image URL, cropped for social previews (1200x630). */
export const ogImageUrl = (asset) =>
  asset?.fields?.file?.url ? `https:${asset.fields.file.url}?w=1200&h=630&fit=fill&fm=jpg&q=80` : null;

/** Splits "# Heading" markdown into [{ title, content }] sections. */
export function splitSections(text, headingPrefix, joiner) {
  const sections = [];
  let current = null;
  for (const line of (text || "").split("\n")) {
    if (line.startsWith(headingPrefix)) {
      if (current) sections.push(current);
      current = { title: line.replace(/^#+|"+$/g, "").trim(), content: "" };
    } else if (current) {
      current.content += line + joiner;
    }
  }
  if (current) sections.push(current);
  return sections;
}

/** Renders a JSON-LD object as a script tag payload (escapes "<" to stay inside the tag). */
export const jsonLd = (data) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
