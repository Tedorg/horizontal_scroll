"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "@/styles/ImageBlock.module.css";

// Let Contentful's Images API do the resizing instead of re-optimizing through Next.
const contentfulLoader = ({ src, width, quality }) =>
  `${src}?w=${Math.min(width, 4000)}&fm=webp&q=${quality || 75}`;

// How far ahead of the visible area to start loading, relative to the scroller's size.
const LOAD_AHEAD = "200%";

// Tiny version (~1-3 KB) shown blurred while the full image loads.
const placeholderUrl = (src) => `${src}?w=40&q=30&fm=webp`;

export default function ImageBlock({ item, index, priority = false }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const containerRef = useRef(null);

  const { file, title } = item.fields;
  const { width, height } = file.details.image;
  const src = `https:${file.url}`;

  // Native lazy loading barely looks ahead inside a horizontal scroller,
  // so watch the scroller ourselves and switch to eager loading early.
  useEffect(() => {
    if (priority || isNear || !containerRef.current) return;
    const root = containerRef.current.closest("[data-scroller]");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { root, rootMargin: `${LOAD_AHEAD} ${LOAD_AHEAD} ${LOAD_AHEAD} ${LOAD_AHEAD}` }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [priority, isNear]);

  return (
    <div ref={containerRef} className={styles.imageContainer}>
      <div
        className={`${styles.imageOverlay} ${isLoaded ? styles.hidden : ""}`}
        style={{ backgroundImage: `url(${placeholderUrl(src)})` }}
      />

      <Image
        loader={contentfulLoader}
        src={src}
        alt={title || ""}
        width={width}
        height={height}
        // Desktop images are 90vh tall, so their width follows from the aspect ratio.
        sizes={`(max-width: 768px) 100vw, calc(90vh * ${(width / height).toFixed(4)})`}
        quality={80}
        className={styles.image}
        priority={priority}
        {...(!priority && { loading: isNear ? "eager" : "lazy" })}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}
