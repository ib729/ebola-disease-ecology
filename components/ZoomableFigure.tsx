"use client";

import { useEffect, useRef } from "react";

interface ZoomableFigureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit: React.ReactNode;
  creditAsSmall?: boolean;
  dialogId: string;
  dialogLabel: string;
  figureClassName: string;
  priority?: boolean;
}

export function ZoomableFigure({
  src,
  alt,
  width,
  height,
  credit,
  creditAsSmall = false,
  dialogId,
  dialogLabel,
  figureClassName,
  priority = false,
}: ZoomableFigureProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    for (const image of [imageRef.current, dialogImgRef.current]) {
      if (image?.complete) image.classList.add("is-loaded");
    }
  }, []);

  const revealImage = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.classList.add("is-loaded");
  };

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const dialog = dialogRef.current;
    if (!dialog) return;
    event.preventDefault();
    linkRef.current?.focus({ preventScroll: true });
    dialog.showModal();
  };

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    const image = dialogImgRef.current;
    if (!dialog || !image || !image.naturalWidth || !image.naturalHeight) return;

    const rect = image.getBoundingClientRect();
    const scale = Math.min(
      rect.width / image.naturalWidth,
      rect.height / image.naturalHeight,
    );
    const renderedWidth = image.naturalWidth * scale;
    const renderedHeight = image.naturalHeight * scale;
    const left = rect.left + (rect.width - renderedWidth) / 2;
    const top = rect.top + (rect.height - renderedHeight) / 2;

    if (
      event.clientX < left ||
      event.clientX > left + renderedWidth ||
      event.clientY < top ||
      event.clientY > top + renderedHeight
    ) {
      dialog.close();
    }
  };

  return (
    <>
      <figure className={figureClassName}>
        <a
          ref={linkRef}
          href={src}
          className="image-zoom-link block w-full max-w-full mx-auto cursor-zoom-in"
          aria-haspopup="dialog"
          aria-controls={dialogId}
          onClick={handleLinkClick}
        >
          <img
            ref={imageRef}
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            onLoad={revealImage}
            onError={revealImage}
            className="zoomable-image block w-full max-w-full h-auto mx-0 object-contain"
          />
        </a>
        {creditAsSmall ? (
          <figcaption className="mt-3 text-[0.9rem] leading-[1.4] text-left compact:mt-[0.35rem]">
            <small className="photo-credit block mt-[0.35rem] text-[#aaa] text-[0.8rem] leading-[1.3] text-right">
              {credit}
            </small>
          </figcaption>
        ) : (
          <figcaption className="photo-credit block mt-[0.35rem] text-[#aaa] text-[0.8rem] leading-[1.3] text-right">
            {credit}
          </figcaption>
        )}
      </figure>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label={dialogLabel}
        onClick={handleDialogClick}
        className="image-zoom-dialog fixed inset-0 box-border w-screen h-dvh max-w-none max-h-none m-0 p-[max(0.5rem,env(safe-area-inset-top))_max(0.5rem,env(safe-area-inset-right))_max(0.5rem,env(safe-area-inset-bottom))_max(0.5rem,env(safe-area-inset-left))] border-0 text-white bg-black overflow-hidden"
      >
        <img
          ref={dialogImgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={revealImage}
          onError={revealImage}
          className="zoomable-image block w-full h-full min-w-0 min-h-0 object-contain"
        />
      </dialog>
    </>
  );
}
