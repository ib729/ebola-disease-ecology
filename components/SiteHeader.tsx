"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/lib/sections";

type HeaderVariant = "default" | "home" | "ebola";

interface SiteHeaderProps {
  variant?: HeaderVariant;
}

function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

export function SiteHeader({ variant = "default" }: SiteHeaderProps) {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);

  useEffect(() => {
    const details = detailsRef.current;
    const summary = summaryRef.current;
    if (!details || !summary) return;

    const onPointerEnter = ({ pointerType }: PointerEvent) => {
      if (pointerType === "mouse") details.open = true;
    };

    const onPointerLeave = ({ pointerType }: PointerEvent) => {
      if (pointerType === "mouse" && !details.querySelector(":focus-visible")) {
        details.open = false;
      }
    };

    const onFocusOut = ({ relatedTarget }: FocusEvent) => {
      if (
        (!relatedTarget || !details.contains(relatedTarget as Node)) &&
        !details.matches(":hover")
      ) {
        details.open = false;
      }
    };

    const onDocumentPointerDown = (event: PointerEvent) => {
      if (!details.contains(event.target as Node)) {
        details.open = false;
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !details.open) return;
      event.preventDefault();
      details.open = false;
      summary.focus();
    };

    details.addEventListener("pointerenter", onPointerEnter);
    details.addEventListener("pointerleave", onPointerLeave);
    details.addEventListener("focusout", onFocusOut);
    document.addEventListener("pointerdown", onDocumentPointerDown);
    details.addEventListener("keydown", onKeyDown);

    return () => {
      details.removeEventListener("pointerenter", onPointerEnter);
      details.removeEventListener("pointerleave", onPointerLeave);
      details.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("pointerdown", onDocumentPointerDown);
      details.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
    setHiddenOnScroll(false);
  }, [pathname]);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let anchorY = lastY;
    let scrollingDown = false;

    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (detailsRef.current?.open || y <= 8) {
        setHiddenOnScroll(false);
        lastY = y;
        anchorY = y;
        return;
      }

      const delta = y - lastY;
      if (delta === 0) return;

      if (delta > 0) {
        if (!scrollingDown) {
          scrollingDown = true;
          anchorY = lastY;
        }
        if (y - anchorY > 12) {
          setHiddenOnScroll(true);
        }
      } else {
        if (scrollingDown) {
          scrollingDown = false;
          anchorY = lastY;
        }
        if (anchorY - y > 4) {
          setHiddenOnScroll(false);
        }
      }

      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const headerClass =
    variant === "home"
      ? "site-header fixed inset-x-0 top-0 z-[2] pt-5 pb-3 px-[var(--page-gutter)]"
      : variant === "ebola"
        ? "site-header pt-5 pb-3 px-[var(--page-gutter)]"
        : "site-header pt-5 pb-3";

  const navClass =
    variant === "home"
      ? "flex items-start justify-between max-w-[72rem] mx-auto"
      : variant === "ebola"
        ? "grid grid-cols-[minmax(0,1fr)_auto] items-center max-w-[72rem] mx-auto compact:flex compact:items-start compact:justify-between"
        : "flex items-start justify-between";

  const navItemClass =
    "grid place-items-center min-w-12 min-h-12 box-border px-[var(--nav-inline-padding)] text-[1.375rem]";

  return (
    <header
      className={headerClass}
      data-hidden={hiddenOnScroll ? "true" : undefined}
    >
      <nav aria-label="Sections" className={navClass + " px-2 compact:px-0"}>
        <Link
          href="/"
          aria-current={currentPath === "/" ? "page" : undefined}
          className={variant === "ebola" ? `${navItemClass} justify-self-start` : navItemClass}
        >
          Home
        </Link>
        <details
          ref={detailsRef}
          className={
            variant === "ebola"
              ? "contents-menu relative block justify-self-end"
              : "contents-menu relative block"
          }
        >
          <summary ref={summaryRef} className={navItemClass}>
            Contents
          </summary>
          <ul className="absolute bg-black top-full right-0 z-[1] box-border w-max max-w-[80vw] m-0 py-1 px-0 text-end list-none compact:top-auto compact:bottom-full">
            {SECTIONS.map(({ href, label }) => {
              const isCurrent = currentPath === normalizePath(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isCurrent ? "page" : undefined}
                    className="block py-[0.35rem] pl-[0.65rem] pr-[var(--nav-inline-padding)]"
                    onClick={() => {
                      if (detailsRef.current) detailsRef.current.open = false;
                    }}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </details>
      </nav>
    </header>
  );
}
