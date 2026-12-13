import HorizontalScroll from "@/components/HorizontalScroll";
import { BASE_OG, getGalleryEntries, jsonLd, ogImageUrl, SITE_URL } from "@/lib/contentful";

const TITLE = "Work";
const DESCRIPTION =
  "Urushi lacquerware, spoons, bowls, cups and furniture handmade by Andrea Rüeger in Switzerland.";

export async function generateMetadata() {
  let image = null;
  try {
    image = ogImageUrl((await getGalleryEntries("work"))[0]?.images[0]);
  } catch {}
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: "/work" },
    openGraph: { ...BASE_OG, title: TITLE, description: DESCRIPTION, url: "/work", ...(image && { images: [image] }) },
  };
}

// Each piece as a schema.org VisualArtwork made by Andrea Rüeger.
function workJsonLd(content) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Work by Andrea Rüeger",
    url: `${SITE_URL}/work`,
    itemListElement: content.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "VisualArtwork",
        name: item.fields.title,
        ...(item.fields.text && { description: item.fields.text }),
        ...(item.images[0]?.fields?.file?.url && { image: `https:${item.images[0].fields.file.url}` }),
        creator: { "@id": `${SITE_URL}/#andrea` },
      },
    })),
  };
}

export default async function WorkPage() {
  try {
    const content = await getGalleryEntries("work");

    return (
      <>
        <h1 className="sr-only">Work: urushi lacquerware and furniture by Andrea Rüeger</h1>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(workJsonLd(content))} />
        <HorizontalScroll content={content} hasIndex={true} />
      </>
    );
  } catch (error) {
    console.error("Error fetching Contentful data:", error);
    return <p>Error loading content</p>;
  }
}

// ISR: regenerate at most every 60 seconds
export const revalidate = 60;
