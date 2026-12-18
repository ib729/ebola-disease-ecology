"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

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
      href="#top"
      hidden={!visible}
      className="back-to-top fixed right-[max(var(--page-gutter),env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-[1] box-border grid place-items-center min-w-12 min-h-12 px-[var(--nav-inline-padding)] text-inherit bg-transparent text-[1.375rem] leading-inherit underline hover:text-black hover:bg-white hover:no-underline focus-visible:text-black focus-visible:bg-white focus-visible:no-underline"
    >
      Back to top
    </a>
  );
}
