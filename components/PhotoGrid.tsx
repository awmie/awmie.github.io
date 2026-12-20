"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Reveal from "@/components/Reveal"
import type { Photo } from "@/lib/content"

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const isOpen = active !== null
  const current = active !== null ? photos[active] : null

  const close = useCallback(() => setActive(null), [])
  const move = useCallback(
    (direction: number) =>
      setActive((cur) =>
        cur === null ? cur : (cur + direction + photos.length) % photos.length,
      ),
    [photos.length],
  )

  useEffect(() => {
    if (!isOpen) return undefined

    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      else if (event.key === "ArrowRight") move(1)
      else if (event.key === "ArrowLeft") move(-1)
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [isOpen, close, move])

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        {photos.map((photo, index) => (
          <Reveal key={photo.src} delay={(index % 2) * 0.08}>
            <figure className="group">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Open photo: ${photo.title}`}
                className="relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-ink-2"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square h-auto w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="flex items-baseline gap-2 font-pixel text-[10px] uppercase tracking-wide text-bone">
                  <span className="font-mono text-dim">{String(index + 1).padStart(2, "0")}</span>
                  {photo.title}
                </span>
                <span className="hidden font-mono text-[10px] uppercase tracking-wide text-dim transition-colors group-hover:text-accent sm:inline">
                  View ↗
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} — enlarged photo`}
          className="fixed inset-0 z-[100] flex flex-col bg-ink px-4 py-5 sm:px-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wide text-dim">
              {String((active ?? 0) + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              className="font-mono text-[10px] uppercase tracking-wide text-bone transition-colors hover:text-accent"
            >
              Close &times;
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center py-4 sm:py-6">
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-full max-w-full rounded-xl border border-line object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous photo"
              className="font-mono text-[10px] uppercase tracking-wide text-bone transition-colors hover:text-accent"
            >
              &larr; Prev
            </button>
            <div className="min-w-0 text-center">
              <p className="font-pixel text-[10px] uppercase tracking-wide text-bone">{current.title}</p>
              <p className="mx-auto mt-2 hidden max-w-xl font-mono text-[10px] leading-relaxed text-dim sm:block">
                {current.alt}
              </p>
            </div>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next photo"
              className="font-mono text-[10px] uppercase tracking-wide text-bone transition-colors hover:text-accent"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}
    </>
  )
}
