"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

/* Shared with WebGLHero's fallback — shown while the Three.js chunk loads,
   on devices without WebGL, and when the user prefers reduced motion. */
const gradientStyle = {
  backgroundColor: "var(--ink)",
  backgroundImage:
    "radial-gradient(120% 90% at 50% 0%, rgba(242,169,59,0.20) 0%, transparent 55%), radial-gradient(80% 80% at 80% 20%, rgba(63,143,214,0.18) 0%, transparent 60%), radial-gradient(90% 90% at 15% 78%, rgba(226,85,77,0.18) 0%, transparent 55%)",
}

function HeroGradient() {
  return <div className="absolute inset-0" style={gradientStyle} aria-hidden="true" />
}

/* The WebGL hero pulls in three.js, which is heavy — lazy-load it
   client-side only so it never enters the initial HTML and never blocks
   first paint. This wrapper is a Client Component because `ssr: false`
   is only allowed there. */
const WebGLHero = dynamic(() => import("@/components/WebGLHero"), {
  ssr: false,
  loading: () => <HeroGradient />,
})

export default function ClientHero() {
  const [reduced, setReduced] = useState<boolean | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Unresolved (SSR/first paint) or reduced motion: skip three.js entirely.
  if (reduced !== false) return <HeroGradient />

  return <WebGLHero />
}
