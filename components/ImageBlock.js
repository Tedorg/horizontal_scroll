"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "@/styles/ImageBlock.module.css";

// Let Contentful's Images API do the resizing instead of re-optimizing through Next.
const contentfulLoader = ({ src, width, quality }) =>
  `${src}?w=${Math.min(width, 4000)}&fm=webp&q=${quality || 75}`;

export default function ImageBlock({ item, index, priority = false }) {
  const [isLoaded, setIsLoaded] = useState(false);

  const { file, title } = item.fields;

  return (
    <div className={styles.imageContainer}>
      <div className={`${styles.imageOverlay} ${isLoaded ? styles.hidden : ""}`} />

      <Image
        loader={contentfulLoader}
        src={`https:${file.url}`}
        alt={title || ""}
        width={file.details.image.width}
        height={file.details.image.height}
        sizes="(max-width: 768px) 100vw, 80vw"
        quality={80}
        className={styles.image}
        priority={priority}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}
