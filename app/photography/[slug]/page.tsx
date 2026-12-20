import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import NoiseOverlay from "@/components/NoiseOverlay"
import PhotoGrid from "@/components/PhotoGrid"
import Reveal from "@/components/Reveal"
import { collections, site } from "@/lib/content"

interface CollectionPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }))
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params
  const collection = collections.find((item) => item.slug === slug)
  if (!collection) return {}

  const locationPart = collection.location ? ` — ${collection.location}` : ""
  const count = collection.photos.length

  return {
    title: collection.name,
    description:
      collection.blurb ??
      `${collection.name}${locationPart} — ${count} ${count === 1 ? "photograph" : "photographs"} by ${site.name}.`,
    alternates: { canonical: `/photography/${collection.slug}/` },
    robots: count === 0 ? { index: false, follow: false } : undefined,
  }
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params
  const collection = collections.find((item) => item.slug === slug)
  if (!collection) notFound()

  const count = collection.photos.length
  const meta = [collection.location, `${count} ${count === 1 ? "frame" : "frames"}`]
    .filter(Boolean)
    .join(" · ")

  return (
    <main id="top">
      <Nav />

      <header className="mx-auto max-w-6xl px-6 pb-12 pt-36 md:pb-16 md:pt-44">
        <Reveal>
          <a
            href="/photography/"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wide text-muted transition-colors hover:text-accent"
          >
            &larr; All collections
          </a>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-10 font-pixel text-[10px] uppercase tracking-wide text-accent">Photography</p>
        </Reveal>
        <Reveal delay={0.12}>
          <h1 className="mt-6 max-w-3xl font-pixel text-2xl leading-[1.25] tracking-wide text-bone md:text-4xl">
            {collection.name}
          </h1>
        </Reveal>
        {collection.blurb && (
          <Reveal delay={0.18}>
            <p className="mt-8 max-w-2xl font-sans text-sm leading-relaxed text-bone md:text-base">
              {collection.blurb}
            </p>
          </Reveal>
        )}
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32" aria-labelledby="collection-grid">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
          <h2 id="collection-grid" className="font-pixel text-[10px] uppercase tracking-wide text-accent">
            Frames
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-wide text-dim">{meta}</span>
        </div>

        {count > 0 ? (
          <PhotoGrid photos={collection.photos} />
        ) : (
          <div className="rounded-2xl border border-dashed border-line px-6 py-20 text-center">
            <p className="font-pixel text-[10px] uppercase tracking-wide text-muted">
              Photos coming soon.
            </p>
          </div>
        )}
      </section>

      <Footer />
      <NoiseOverlay />
    </main>
  )
}
