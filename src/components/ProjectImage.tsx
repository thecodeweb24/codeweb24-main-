"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";

type ProjectImageProps = {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  fallbackAlt?: string;
  projectTitle: string;
  category: string;
  srcIsLogo?: boolean;
  fallbackIsLogo?: boolean;
  priority?: boolean;
};

export default function ProjectImage({
  src,
  fallbackSrc,
  alt,
  fallbackAlt,
  projectTitle,
  category,
  srcIsLogo = false,
  fallbackIsLogo = false,
  priority = false,
}: ProjectImageProps) {
  const [activeSrc, setActiveSrc] = useState(src || fallbackSrc);
  const [usedFallback, setUsedFallback] = useState(!src && Boolean(fallbackSrc));
  const [activeImageIsLogo, setActiveImageIsLogo] = useState(
    src ? srcIsLogo : Boolean(fallbackSrc && fallbackIsLogo),
  );
  const imageRef = useRef<HTMLImageElement>(null);
  const screenshotPath = src?.match(
    /^https:\/\/image\.thum\.io\/get\/width\/\d+(\/crop\/0\/.+)$/i,
  )?.[1];
  const screenshotSrcSet = screenshotPath
    ? [640, 960, 1440]
        .map((width) => `https://image.thum.io/get/width/${width}${screenshotPath} ${width}w`)
        .join(", ")
    : undefined;

  const handleImageError = () => {
    if (!usedFallback && fallbackSrc && activeSrc !== fallbackSrc) {
      console.error(`Primary project image unavailable for "${projectTitle}": ${activeSrc}`);
      setActiveSrc(fallbackSrc);
      setUsedFallback(true);
      setActiveImageIsLogo(fallbackIsLogo);
      return;
    }

    console.error(`No project image is available for "${projectTitle}".`, {
      coverImage: src,
      logo: fallbackSrc,
    });
    setActiveSrc(undefined);
  };

  const inspectLoadedImage = (image: HTMLImageElement) => {
    if (
      usedFallback ||
      !fallbackSrc ||
      !activeSrc?.startsWith("https://image.thum.io/")
    ) {
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = 12;
    canvas.height = 12;
    const context = canvas.getContext("2d");
    if (!context) return;

    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const sampledColors = new Set<string>();

    for (let index = 0; index < pixels.length; index += 4) {
      sampledColors.add(
        `${pixels[index] >> 5}-${pixels[index + 1] >> 5}-${pixels[index + 2] >> 5}`,
      );
    }

    if (sampledColors.size <= 2) {
      console.error(`Blank project preview for "${projectTitle}": ${activeSrc}`);
      setActiveSrc(fallbackSrc);
      setUsedFallback(true);
      setActiveImageIsLogo(fallbackIsLogo);
    }
  };

  const handleImageLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    inspectLoadedImage(event.currentTarget);
  };

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) {
      inspectLoadedImage(image);
    }
  }, [activeSrc, fallbackSrc, usedFallback]);

  return (
    <div className="project-image-frame">
      {activeSrc ? (
        <img
          src={activeSrc}
          ref={imageRef}
          alt={
            usedFallback
              ? fallbackAlt ||
                (activeImageIsLogo ? `${projectTitle} brand mark` : alt)
              : alt
          }
          width={1440}
          height={990}
          className={`project-visual-image${activeImageIsLogo ? " is-logo" : ""}`}
          srcSet={usedFallback ? undefined : screenshotSrcSet}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          crossOrigin={activeSrc.startsWith("https://image.thum.io/") ? "anonymous" : undefined}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      ) : (
        <div
          className="project-visual-fallback"
          role="img"
          aria-label={`${projectTitle}, ${category}`}
        >
          <span className="project-placeholder-kicker">{category}</span>
          <span className="project-placeholder-title">{projectTitle}</span>
          <span className="project-placeholder-mark" aria-hidden="true">
            C24
          </span>
        </div>
      )}
    </div>
  );
}
