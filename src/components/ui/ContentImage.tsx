"use client";

import { useState } from "react";

interface ContentImageProps {
  src?: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

export function ContentImage({
  src,
  fallbackSrc,
  alt,
  className = "w-full h-full object-cover",
}: ContentImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = src && src !== failedSrc ? src : fallbackSrc;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => {
        if (resolvedSrc !== fallbackSrc) {
          setFailedSrc(resolvedSrc);
        }
      }}
    />
  );
}
