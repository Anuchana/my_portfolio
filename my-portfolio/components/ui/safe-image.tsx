"use client";

import Image, { type ImageProps } from "next/image";
import { useState, type ReactNode } from "react";

type SafeImageProps = Omit<ImageProps, "src" | "alt" | "onError"> & {
  src: string;
  alt: string;
  fallback: ReactNode;
};

/**
 * next/image that swaps to a fallback passed from a Server Component when the
 * file fails to load. Keeps the parent card a Server Component.
 */
export default function SafeImage({
  src,
  alt,
  fallback,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return <>{fallback}</>;

  return <Image src={src} alt={alt} {...props} onError={() => setFailed(true)} />;
}
