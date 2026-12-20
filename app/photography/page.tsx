import type { Metadata } from "next"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import NoiseOverlay from "@/components/NoiseOverlay"
import Reveal from "@/components/Reveal"
import { collections, site } from "@/lib/content"

export const metadata: Metadata = {
  title: "Photography",
  description: `Selected photographs by ${site.name} (${site.handle}) — light, colour, and the quiet in between.`,
  alternates: { canonical: "/photography/" },
}

export default function PhotographyPage() {
  const published = collections.filter((collection) => collection.photos.length > 0)
  const totalPhotos = published.reduce((sum, collection) => sum + collection.photos.length, 0)

  return (
    <main id="top">
      <Nav />

      <header className="mx-auto max-w-6xl px-6 pb-12 pt-36 md:pb-16 md:pt-44">
        <Reveal>
          <p className="font-pixel text-[10px] uppercase tracking-wide text-accent">Photography</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-8 max-w-3xl font-pixel text-2xl leading-[1.25] tracking-wide text-bone md:text-4xl">
            Frames I&rsquo;ve kept.
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-2xl font-sans text-sm leading-relaxed text-bone md:text-base">
            A small collection of photographs &mdash; light, colour, and the quiet in between.
          </p>
        </Reveal>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32" aria-labelledby="photography-collections">
        <div className="mb-10 flex items-center justify-between border-t border-line pt-6">
          <h2 id="photography-collections" className="font-pixel text-[10px] uppercase tracking-wide text-accent">
            Collections
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-wide text-dim">
            {String(published.length).padStart(2, "0")} albums &middot; {String(totalPhotos).padStart(2, "0")} frames
          </span>
        </div>

        {published.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {published.map((collection, index) => (
              <Reveal key={collection.slug} delay={(index % 2) * 0.08}>
                <a
                  href={`/photography/${collection.slug}/`}
                  className="group block overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-accent"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={collection.cover ?? collection.photos[0].src}
                      alt=""
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-sm bg-ink px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-bone">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-4 p-5">
                    <div className="min-w-0">
                      <h3 className="font-pixel text-[11px] uppercase tracking-wide text-bone md:text-xs">
                        {collection.name}
                      </h3>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-wide text-dim">
                        {[
                          collection.location,
                          `${collection.photos.length} ${collection.photos.length === 1 ? "frame" : "frames"}`,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-bone transition-colors group-hover:text-accent"
                    >
                      View ↗
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="font-mono text-[10px] uppercase tracking-wide text-muted">
            Photos coming soon.
          </p>
        )}
      </section>

      <Footer />
      <NoiseOverlay />
    </main>
  )
}
