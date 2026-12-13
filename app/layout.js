import "./globals.css";
import { createClient } from "contentful";
import InquiryButton from "@/components/InquiryButton";
import { ContentProvider } from "@/context/ContentContext";
import Header from "@/components/Header";

const client = createClient({
  space: process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID,
  accessToken: process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN,
});

export const metadata = {
  title: "Andrea Rueeger Urushi",
  description:
    "Urushicraft, crafted in Switzerland, handmade by Andrea Rüeger. Furniture handmade by Andrea Rüeger.",
  keywords:
    "Urushiwork, Handcrafted Urushiware made in Switzerland. Urushi, Urushilacquer, Japaneselacquer, Lacquerware, Handcraft, Artisan, Handmadefurniture, Kanna, Kiridashi, Wood, Woodturning, Maki, Fushimi, Fushimi Urushi Kobo, Tomohiro Sato, Urushi Spoons, Japan, Andrea Rueeger, Andrea Rüeger, Rüeger",
  authors: [{ name: "Andrea Rüeger" }],
  icons: { icon: "/favicon.ico" },
  other: { "revisit-after": "7 days" },
};

// Menu + info text come from Contentful; refresh them at the same rate as the pages.
export const revalidate = 60;

async function getLayoutContent() {
  try {
    const [menuData, infoData] = await Promise.all([
      client.getContentTypes(),
      client.getEntries({ content_type: "info" }),
    ]);
    // Only pass what the client components use.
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
}

export default async function RootLayout({ children }) {
  const { content, infoContent } = await getLayoutContent();

  return (
    <html lang="en">
      <body>
        <ContentProvider content={content} infoContent={infoContent}>
          <Header />
          <main>{children}</main>
          <InquiryButton />
        </ContentProvider>
      </body>
    </html>
  );
}
