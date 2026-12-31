"use client";

import { useEffect, useState } from "react";
import { Photo } from "@/components/Photo";
import type { PhotoName } from "@/lib/photos";

type Shot = {
  name: PhotoName;
  alt: string;
  caption: string;
  ratio: string;
  span?: boolean;
};

const gallery: Shot[] = [
  {
    name: "front",
    alt: "Front of the peach two-story villa with palms",
    caption: "Your villa in Noord, at the end of a quiet cul-de-sac",
    ratio: "16 / 7",
    span: true,
  },
  {
    name: "living",
    alt: "Living room under a wood cathedral ceiling",
    caption: "Open living room with a 20 ft cathedral ceiling",
    ratio: "3 / 2",
  },
  {
    name: "kitchen",
    alt: "White kitchen with a granite island",
    caption: "Eat-in kitchen with an island",
    ratio: "1600 / 1195",
  },
  {
    name: "living-pool",
    alt: "Living room looking out to the patio and pool",
    caption: "Living room opening to the patio and pool",
    ratio: "1600 / 893",
  },
  {
    name: "palm-bed",
    alt: "Bedroom with a palm-leaf quilt and sliding doors",
    caption: "Bedroom with sliding doors to the patio",
    ratio: "3 / 2",
  },
  {
    name: "blue-bed",
    alt: "Bedroom with blue coral bedding",
    caption: "Bedroom with garden views",
    ratio: "1600 / 1195",
  },
  {
    name: "twins",
    alt: "Twin bedroom with leaf quilts",
    caption: "Twin bedroom, part of the 3 bedrooms that sleep 6",
    ratio: "1600 / 1195",
  },
  {
    name: "dining",
    alt: "Living and dining area under the wood ceiling",
    caption: "Dining area beside the living room",
    ratio: "3 / 2",
  },
];

export function Gallery() {
  const [shot, setShot] = useState<Shot | null>(null);

  useEffect(() => {
    if (!shot) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setShot(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shot]);

  return (
    <>
      <div className="gallery-grid">
        {gallery.map((item) => (
          <button
            key={item.caption}
            className={item.span ? "gallery-item span" : "gallery-item"}
            type="button"
            onClick={() => setShot(item)}
          >
            <span className="gallery-frame" style={{ aspectRatio: item.ratio }}>
              <Photo
                name={item.name}
                alt={item.alt}
                sizes={item.span ? "(max-width: 1120px) 100vw, 1120px" : "(max-width: 720px) 100vw, 360px"}
              />
            </span>
            <span className="gallery-caption">{item.caption}</span>
          </button>
        ))}
      </div>
      {shot ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={shot.alt} onClick={() => setShot(null)}>
          <div className="lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <Photo name={shot.name} alt={shot.alt} sizes="100vw" />
            <p>Click or press Escape to close</p>
            <button className="btn btn-light" type="button" onClick={() => setShot(null)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
