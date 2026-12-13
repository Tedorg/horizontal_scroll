"use client";
import { gsap } from "gsap";
import React, { useEffect, useState, useRef } from "react";
import ImageBlock from "@/components/ImageBlock";

import ExpandableText from "@/components/ExpandableText";
import styles from "@/styles/HorizontalScroll.module.css";

export default function HorizontalScroll({ content, hasIndex }) {
  const [isMobile, setIsMobile] = useState(false);
  const scrollContainer = useRef(null);

  // Detect Screen Size for Mobile/Desktop Behavior
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768); // Mobile breakpoint
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // GSAP Horizontal Scrolling for Desktop
  useEffect(() => {
    if (isMobile || !scrollContainer.current) return;
    const container = scrollContainer.current;

    // One reusable tween that gets retargeted, instead of a new tween per wheel event.
    const scrollTo = gsap.quickTo(container, "scrollLeft", { duration: 0.5, ease: "power2.out" });

    const handleScroll = (event) => {
      event.preventDefault();
      const scrollAmount = event.deltaY + event.deltaX;
      scrollTo(container.scrollLeft + scrollAmount * 5.5); // Adjust scroll multiplier as needed
    };

    container.addEventListener("wheel", handleScroll, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleScroll);
      gsap.killTweensOf(container);
    };
  }, [isMobile]);

  return (
    <div>
      <div ref={scrollContainer} className={styles.scrollWrapper} data-scroller>
        {content.map((item, entryIndex) => {
  
          // Determine margin_right based on hasIndex
          let margin_right = 0;
          if (hasIndex) {
            margin_right = item.fields.margin || 40;
          }
  
          if (Array.isArray(item.images)) {
            return item.images.map((image, imgIndex) => (
              <div 
                key={`${entryIndex}-${imgIndex}`} 
                className={styles.contentBlock} 
                style={{ margin: `0 ${margin_right}px 0 0` }}
              >
                <ImageBlock
                  item={image}
                  index={`${entryIndex + 1}-${imgIndex + 1}`}
                  priority={entryIndex === 0 && imgIndex === 0}
                />
                {imgIndex === 0 && hasIndex && (
                  // <ExpandableText text={item.fields.text} title={`${item.fields.title} #${imgIndex + 1}`} />
                  <ExpandableText text={item.fields.text} title={`${item.fields.title} `} />

                )}
                {imgIndex > 0 && hasIndex && (
                  // <ExpandableText text={`#${imgIndex + 1}`} title={item.fields.title} />
                  <ExpandableText text="" title={item.fields.title} />

                )}
                {!hasIndex && <ExpandableText text={item.fields.text} title={item.fields.title} />}
              </div>
            ));
          } else {
            // If item.images is not an array, directly pass item to ImageBlock
            return (
              <div 
                key={entryIndex} 
                className={styles.contentBlock} 
                style={{ margin: `0 ${margin_right}px 0 0` }}
              >
                <ImageBlock item={item} index={entryIndex + 1} priority={entryIndex === 0} />
                {!hasIndex && <ExpandableText text={item.fields.text} title={item.fields.title} />}
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}