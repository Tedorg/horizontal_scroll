import styles from "@/styles/glossary.module.css";
import { BASE_OG, getSingleText, jsonLd, splitSections, SITE_URL } from "@/lib/contentful";

export const metadata = {
  title: "Urushi Glossary",
  description:
    "Glossary of urushi and Japanese lacquer terms, techniques and materials, explained by Andrea Rüeger.",
  alternates: { canonical: "/glossary" },
  openGraph: { ...BASE_OG, title: "Urushi Glossary", url: "/glossary" },
};

// Each term as a schema.org DefinedTerm, so search engines and AI assistants can cite definitions.
function glossaryJsonLd(sections) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Urushi Glossary",
    url: `${SITE_URL}/glossary`,
    author: { "@id": `${SITE_URL}/#andrea` },
    hasDefinedTerm: sections.map((s) => ({
      "@type": "DefinedTerm",
      name: s.title,
      description: s.content.trim(),
    })),
  };
}

export default async function GlossaryPage() {
  let sections = [];
  try {
    sections = splitSections(await getSingleText("glossary", "entries"), "###", " ");
  } catch (error) {
    console.error("Error fetching Contentful data:", error);
  }

  return (
    <>
      <h1 className="sr-only">Urushi glossary</h1>
      {sections.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(glossaryJsonLd(sections))} />
      )}
      <div className={styles.grid}>
        {sections.map((section, index) => (
          <div key={index} className={styles.item}>
            <div id={`content-${index}`} className={styles.textBlock}>
              <h2 className={styles.heading}>{section.title}</h2>
              <p> {section.content}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ISR: regenerate at most every 60 seconds
export const revalidate = 60;
