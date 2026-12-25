"use client";

import { useRef, useState } from "react";
import Container from "@/components/ui/container";

export interface GalleryPhoto {
  src: string;
  alt: string;
}

// 1. Put your images in public/gallery/
// 2. Add entries here — the grid automatically expands as you add more.
const photos: GalleryPhoto[] = [
  { src: "/images/gallery/htg26.webp", alt: "Gallery photo 1" },
  { src: "/images/gallery/csedrama.webp", alt: "Gallery photo 2" },
  { src: "/images/gallery/batch.webp", alt: "Gallery photo 3" },
  { src: "/images/gallery/dbproject.webp", alt: "Gallery photo 4" },
  { src: "/images/gallery/cypher.webp", alt: "Gallery photo 5" },
  { src: "/images/gallery/trip.webp", alt: "Gallery photo 6" },
  { src: "/images/gallery/agentrix.webp", alt: "Gallery photo 7" },
  { src: "/images/gallery/bash.webp", alt: "Gallery photo 8" },
];

const tileClass =
  "group mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text";

function GalleryTile({
  photo,
  index,
  onOpen,
}: {
  photo: GalleryPhoto;
  index: number;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={tileClass} aria-label={`${photo.alt} (image coming soon)`}>
        <span className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1 px-4 text-center text-sm text-text-muted">
          <span className="font-medium text-text">{photo.alt}</span>
          <span>Image coming soon</span>
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label={`Open ${photo.alt || `image ${index + 1}`}`}
      onClick={onOpen}
      className={`${tileClass} cursor-pointer`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="block h-auto w-full object-cover transition duration-300 group-hover:scale-[1.03]"
      />
    </button>
  );
}

export default function GallerySection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  return (
    <section
      id="gallery"
      className="section border-y border-border bg-surface-muted"
    >
      <Container>
        <header className="section-head">
          <h2 className="section-title">Gallery</h2>
          <p className="section-subtitle">
            Snapshots from builds, campus life, hikes, and moments away from the
            terminal.
          </p>
        </header>

        {/* Auto-expanding masonry grid */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {photos.map((photo, i) => (
            <GalleryTile
              key={`${photo.src}-${i}`}
              photo={photo}
              index={i}
              onOpen={() => {
                setSelected(photo);
                dialog.current?.showModal();
              }}
            />
          ))}
        </div>
      </Container>

      {/* Click anywhere outside or press Esc to close */}
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto max-h-[90vh] max-w-[90vw] overflow-hidden rounded-2xl border border-border bg-surface p-0 backdrop:bg-black/80"
      >
        {selected && (
          <img
            src={selected.src}
            alt={selected.alt}
            className="block max-h-[90vh] max-w-[90vw] object-contain"
          />
        )}
      </dialog>
    </section>
  );
}
