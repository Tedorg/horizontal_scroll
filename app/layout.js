import "./globals.css";
import InquiryButton from "@/components/InquiryButton";
import { ContentProvider } from "@/context/ContentContext";
import Header from "@/components/Header";
import { BASE_OG, CITY, CONTACT_EMAIL, getLayoutContent, jsonLd, SITE_NAME, SITE_URL } from "@/lib/contentful";

const DESCRIPTION =
  "Urushicraft, crafted in Switzerland, handmade by Andrea Rüeger. Furniture handmade by Andrea Rüeger.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: DESCRIPTION,
  keywords:
    "Urushiwork, Handcrafted Urushiware made in Switzerland. Urushi, Urushilacquer, Japaneselacquer, Lacquerware, Handcraft, Artisan, Handmadefurniture, Kanna, Kiridashi, Wood, Woodturning, Maki, Fushimi, Fushimi Urushi Kobo, Tomohiro Sato, Urushi Spoons, Japan, Andrea Rueeger, Andrea Rüeger, Rüeger",
  authors: [{ name: "Andrea Rüeger" }],
  icons: { icon: "/favicon.ico" },
  openGraph: {
    ...BASE_OG,
    title: SITE_NAME,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
};

// Menu + info text come from Contentful; refresh them at the same rate as the pages.
export const revalidate = 60;

// Who this site is about, for search engines and AI assistants.
const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#andrea`,
      name: "Andrea Rüeger",
      alternateName: "Andrea Rueeger",
      jobTitle: "Urushi artisan",
      description: DESCRIPTION,
      url: SITE_URL,
      knowsAbout: ["Urushi", "Japanese lacquer", "Lacquerware", "Woodturning", "Handmade furniture"],
      email: CONTACT_EMAIL,
      address: { "@type": "PostalAddress", addressLocality: CITY, addressCountry: "CH" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#andrea` },
    },
  ],
};

export default async function RootLayout({ children }) {
  const { content, infoContent } = await getLayoutContent();

  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(SITE_JSON_LD)} />
        <ContentProvider content={content} infoContent={infoContent}>
          <Header />
          <main>{children}</main>
          <InquiryButton />
        </ContentProvider>
      </body>
    </html>
  );
}
