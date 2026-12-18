"use client";

import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";

interface BackToTopProps {
  targetId?: string;
}

export function BackToTop({ targetId = "ebola-page-top" }: BackToTopProps) {
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      !lenis ||
      event.button ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    const { hash } = event.currentTarget;
    window.history.pushState(null, "", hash);
    document
      .querySelector<HTMLAnchorElement>(".site-header a[href='/']")
      ?.focus({ preventScroll: true });
    lenis.scrollTo(hash);
  };

  useEffect(() => {
    const updateBackToTop = () => {
      const nearBottom =
        window.scrollY > 0 &&
        Math.ceil(window.innerHeight + window.scrollY) >=
          document.documentElement.scrollHeight - 120;
      setVisible(nearBottom);
    };

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    window.addEventListener("resize", updateBackToTop);
    updateBackToTop();

    return () => {
      window.removeEventListener("scroll", updateBackToTop);
      window.removeEventListener("resize", updateBackToTop);
    };
  }, []);

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      hidden={!visible}
      className="ebola-top-link fixed right-[max(var(--page-gutter),env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-[1] box-border grid place-items-center min-w-12 min-h-12 px-[var(--nav-inline-padding)] text-inherit bg-transparent text-[1.375rem] underline"
    >
      Back to top
    </a>
  );
}
