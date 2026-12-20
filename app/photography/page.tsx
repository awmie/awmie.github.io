import type { Metadata } from "next"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import NoiseOverlay from "@/components/NoiseOverlay"
import PhotoGrid from "@/components/PhotoGrid"
import Reveal from "@/components/Reveal"
import { photos, site } from "@/lib/content"

export const metadata: Metadata = {
  title: "Photography",
  description: `Selected photographs by ${site.name} (${site.handle}) — light, colour, and the quiet in between.`,
  alternates: { canonical: "/photography/" },
}

export default function PhotographyPage() {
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

      <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32" aria-labelledby="photography-grid">
        <div className="mb-10 flex items-center justify-between border-t border-line pt-6">
          <h2 id="photography-grid" className="font-pixel text-[10px] uppercase tracking-wide text-accent">
            Selected frames
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-wide text-dim">
            {String(photos.length).padStart(2, "0")}
          </span>
        </div>
        <PhotoGrid photos={photos} />
      </section>

      <Footer />
      <NoiseOverlay />
    </main>
  )
}
