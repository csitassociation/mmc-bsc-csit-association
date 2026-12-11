"use client";
/* eslint-disable @next/next/no-img-element -- CMS uploads are already resized server-side */

import { useRef, useState } from "react";
import { mediaUrl } from "@/lib/api";

// Masonry-ish grid of CMS photos; click opens a native <dialog> lightbox (Esc closes, arrows navigate).
export default function PhotoGrid({ photos }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const go = (d) => setIndex((i) => (i + d + photos.length) % photos.length);

  return (
    <>
      <div className="gap-4 columns-2 md:columns-3 lg:columns-4">
        {photos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            data-reveal
            style={{ "--d": `${(i % 4) * 60}ms` }}
            onClick={() => {
              setIndex(i);
              dialog.current.showModal();
            }}
            className="block w-full mb-4 overflow-hidden border break-inside-avoid group border-ink/10 bg-white/40"
          >
            <img
              src={mediaUrl(p.thumb)}
              alt={p.caption || ""}
              width={p.width}
              height={p.height}
              loading="lazy"
              className="w-full h-auto transition duration-700 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => (e.key === "ArrowRight" ? go(1) : e.key === "ArrowLeft" ? go(-1) : null)}
        className="max-w-[92vw] max-h-[92vh] p-0 bg-transparent backdrop:bg-ink/90"
      >
        {photo && (
          <figure className="relative">
            <img src={mediaUrl(photo.path)} alt={photo.caption || ""} className="max-w-[92vw] max-h-[84vh] w-auto h-auto mx-auto" />
            <figcaption className="flex items-center justify-between gap-4 mt-3 text-sm text-white/80">
              <span>{photo.caption}</span>
              <span className="flex gap-2 shrink-0">
                {photos.length > 1 && (
                  <>
                    <button type="button" onClick={() => go(-1)} className="px-3 py-1 border border-white/30 hover:bg-white/10" aria-label="Previous photo">
                      <i className="bi bi-arrow-left" />
                    </button>
                    <button type="button" onClick={() => go(1)} className="px-3 py-1 border border-white/30 hover:bg-white/10" aria-label="Next photo">
                      <i className="bi bi-arrow-right" />
                    </button>
                  </>
                )}
                <button type="button" onClick={() => dialog.current.close()} className="px-3 py-1 border border-white/30 hover:bg-white/10" aria-label="Close">
                  <i className="bi bi-x-lg" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
