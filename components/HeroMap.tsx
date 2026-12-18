"use client";

import { useCallback, useEffect, useRef } from "react";

export function HeroMap() {
  const imgRef = useRef<HTMLImageElement>(null);
  const revealedRef = useRef(false);

  const reveal = useCallback((img: HTMLImageElement) => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    img
      .decode()
      .catch(() => {})
      .then(() => {
        img.classList.add("is-loaded");
        // Let the browser prepare the first frame before starting the fade.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => img.classList.add("is-animating"));
        });
      });
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      reveal(img);
    }
  }, [reveal]);

  return (
    <main aria-label="Forest and river illustration">
      <img
        ref={imgRef}
        className="map-strip block w-full h-auto object-cover pointer-events-none select-none"
        src="/assets/hero-map-strip.avif"
        alt=""
        width={2720}
        height={3722}
        fetchPriority="high"
        onLoad={(event) => reveal(event.currentTarget)}
      />
    </main>
  );
}
