import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "@/styles/info.module.css";
import { BASE_OG, getSingleText, splitSections } from "@/lib/contentful";

export const metadata = {
  title: "Info",
  description:
    "About Andrea Rüeger and the urushi work: how to order, contact, and background on the craft of Japanese lacquer.",
  alternates: { canonical: "/info" },
  openGraph: { ...BASE_OG, title: "Info", url: "/info" },
};

export default async function InfoPage() {
  let sections = [];
  try {
    sections = splitSections(await getSingleText("info", "text"), "#", "\n");
  } catch (error) {
    console.error("Error fetching Contentful data:", error);
  }

  return (
    <>
      <h1 className="sr-only">About Andrea Rüeger, urushi artisan</h1>
      <div className={styles.grid}>
        {sections.map((section, index) => (
          <div key={index} className={styles.item}>
            <h2 className={styles.heading}>{section.title}</h2>
            <div className={styles.textBlock}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{section.content}</ReactMarkdown>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ISR: regenerate at most every 60 seconds
export const revalidate = 60;
