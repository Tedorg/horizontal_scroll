import HorizontalScroll from "@/components/HorizontalScroll";
import { BASE_OG, getGalleryEntries, ogImageUrl } from "@/lib/contentful";

const TITLE = "Journal";
const DESCRIPTION =
  "Journal of Andrea Rüeger's urushi practice: lacquerware, materials and process, handmade in Switzerland.";

async function getContent() {
  try {
    return await getGalleryEntries("journal");
  } catch (error) {
    console.error("Error fetching Contentful data:", error);
    return [];
  }
}

export async function generateMetadata() {
  const content = await getContent();
  const image = ogImageUrl(content[0]?.images[0]);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: "/journal" },
    openGraph: { ...BASE_OG, title: TITLE, description: DESCRIPTION, url: "/journal", ...(image && { images: [image] }) },
  };
}

export default async function JournalPage() {
  const content = await getContent();

  return (
    <>
      <h1 className="sr-only">Journal: urushi lacquerware by Andrea Rüeger</h1>
      <HorizontalScroll content={content} hasIndex={false} />
    </>
  );
}

// ISR: regenerate at most every 60 seconds
export const revalidate = 60;
