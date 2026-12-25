"use client";

import { useState } from "react";
import Image from "next/image";

type RowMediaProps = {
  src?: string;
  alt: string;
  placeholder: string;
  /** Use the wider 4:3 frame (Experience rows). */
  wide?: boolean;
};

/**
 * RowMedia — square (or wide) image tile for list rows, with a text
 * placeholder fallback when the image is missing or fails to load.
 */
export default function RowMedia({
  src,
  alt,
  placeholder,
  wide = false,
}: RowMediaProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={`row-media${wide ? " row-media--wide" : ""}`}
      aria-hidden={!showImage}
    >
      {showImage ? (
        <Image
          src={src!}
          alt={alt}
          fill
          sizes={wide ? "112px" : "96px"}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="row-placeholder">{placeholder}</span>
      )}
    </div>
  );
}
