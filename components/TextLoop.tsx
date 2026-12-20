"use client"

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react"
import { gsap } from "gsap"
import "./TextLoop.css"

/* Text flowing along a curve (GSAP-driven). Adapted from React Bits TextLoop:
   - "use client" + isomorphic layout effect (no SSR warning)
   - fill/stroke applied via `style` so they can use CSS vars and cross-fade
     with the light/dark theme
   - viewBox height tuned for the wave shape */

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

const VIEW_W = 1200
const VIEW_H = 200
const CX = VIEW_W / 2
const CY = VIEW_H / 2
const EDGE_PAD = 6

type Shape = "circle" | "infinity" | "arch" | "line" | "wave"

const buildPath = (shape: Shape, curviness: number, ribbonWidth: number): string => {
  const c = Math.max(0, curviness)
  const room = Math.max(20, CY - Math.max(0, ribbonWidth) / 2 - EDGE_PAD)

  switch (shape) {
    case "circle": {
      const r = Math.min(90 + c * 0.95, room)
      return `M ${CX - r} ${CY} A ${r} ${r} 0 1 1 ${CX + r} ${CY} A ${r} ${r} 0 1 1 ${CX - r} ${CY} Z`
    }
    case "infinity": {
      const r = 150 + c * 1.4
      const h = Math.min(60 + c * 0.95, room)
      return [
        `M ${CX} ${CY}`,
        `C ${CX + r * 0.55} ${CY - h} ${CX + r} ${CY - h} ${CX + r} ${CY}`,
        `C ${CX + r} ${CY + h} ${CX + r * 0.55} ${CY + h} ${CX} ${CY}`,
        `C ${CX - r * 0.55} ${CY - h} ${CX - r} ${CY - h} ${CX - r} ${CY}`,
        `C ${CX - r} ${CY + h} ${CX - r * 0.55} ${CY + h} ${CX} ${CY}`,
        "Z",
      ].join(" ")
    }
    case "arch": {
      const rise = Math.min(120 + c * 1.1, room * 2)
      return `M 120 ${CY + rise / 2} Q ${CX} ${CY - rise * 1.5} ${VIEW_W - 120} ${CY + rise / 2}`
    }
    case "line":
      return `M -320 ${CY} L ${VIEW_W + 320} ${CY}`
    case "wave":
    default: {
      const a = Math.min(c * 2.2, room * 2)
      return `M -320 ${CY} Q -160 ${CY - a} 0 ${CY} T 320 ${CY} T 640 ${CY} T 960 ${CY} T 1280 ${CY} T ${VIEW_W + 320} ${CY}`
    }
  }
}

interface TextLoopProps {
  text?: string
  shape?: Shape
  path?: string
  speed?: number
  direction?: "forward" | "reverse"
  separator?: string
  curviness?: number
  fontSize?: number
  fontWeight?: number
  letterSpacing?: number
  uppercase?: boolean
  color?: string
  ribbon?: boolean
  ribbonColor?: string
  ribbonWidth?: number
  pauseOnHover?: boolean
  className?: string
  style?: CSSProperties
}

const TextLoop = ({
  text = "React ✦ Bits",
  shape = "wave",
  path,
  speed = 90,
  direction = "forward",
  separator = "✦",
  curviness = 90,
  fontSize = 46,
  fontWeight = 800,
  letterSpacing = 2,
  uppercase = true,
  color = "#ffffff",
  ribbon = true,
  ribbonColor = "#5227FF",
  ribbonWidth = 86,
  pauseOnHover = true,
  className = "",
  style = {},
}: TextLoopProps) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const measureRef = useRef<SVGTextElement>(null)
  const copiesRef = useRef<Array<SVGTextPathElement | null>>([])

  const [metrics, setMetrics] = useState({ length: 0, unitWidth: 0 })

  const rawId = useId()
  const pathId = `text-loop-${rawId.replace(/:/g, "")}`

  const d = useMemo(
    () => path || buildPath(shape, curviness, ribbonWidth),
    [path, shape, curviness, ribbonWidth],
  )

  const unit = useMemo(() => {
    const base = uppercase ? String(text).toUpperCase() : String(text)
    const gap = separator ? ` ${separator} ` : "   "
    return `${base}${gap}`
  }, [text, separator, uppercase])

  const textStyle = useMemo<CSSProperties>(
    () => ({ fontSize: `${fontSize}px`, fontWeight, letterSpacing: `${letterSpacing}px` }),
    [fontSize, fontWeight, letterSpacing],
  )

  useIsoLayoutEffect(() => {
    const pathEl = pathRef.current
    const measureEl = measureRef.current
    if (!pathEl || !measureEl) return undefined

    let cancelled = false

    const measure = () => {
      if (cancelled) return
      let length = 0
      let unitWidth = 0
      try {
        length = pathEl.getTotalLength()
        unitWidth = measureEl.getComputedTextLength()
      } catch {
        return
      }
      if (!length || !unitWidth) return

      setMetrics((prev) =>
        prev.length === length && prev.unitWidth === unitWidth ? prev : { length, unitWidth },
      )
    }

    measure()
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {})
    }

    return () => {
      cancelled = true
    }
  }, [d, unit, fontSize, fontWeight, letterSpacing])

  // Copies are spaced by one natural unit width and the marquee advances by one
  // unit width per cycle, so the text loops seamlessly at its natural spacing
  // (no `textLength` compression that squeezes glyphs into each other).
  const copiesCount =
    metrics.length > 0 && metrics.unitWidth > 0
      ? Math.ceil(metrics.length / metrics.unitWidth) + 2
      : 2

  useEffect(() => {
    const { length, unitWidth } = metrics
    if (!length || !unitWidth) return undefined

    const apply = (offset: number) => {
      copiesRef.current.forEach((el, i) => {
        if (!el) return
        // i = 0 → copy at -unitWidth, i = 1 → copy at offset, and so on
        el.setAttribute("startOffset", String(offset + (i - 1) * unitWidth))
      })
    }

    apply(0)

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced || speed <= 0) return undefined

    const state = { offset: 0 }
    const tween = gsap.to(state, {
      offset: direction === "reverse" ? -unitWidth : unitWidth,
      duration: unitWidth / speed,
      ease: "none",
      repeat: -1,
      onUpdate: () => apply(state.offset),
    })

    const root = rootRef.current
    const pause = () => tween.pause()
    const resume = () => tween.resume()

    if (pauseOnHover && root) {
      root.addEventListener("pointerenter", pause)
      root.addEventListener("pointerleave", resume)
    }

    return () => {
      tween.kill()
      if (pauseOnHover && root) {
        root.removeEventListener("pointerenter", pause)
        root.removeEventListener("pointerleave", resume)
      }
    }
  }, [metrics, copiesCount, speed, direction, pauseOnHover])

  return (
    <div ref={rootRef} className={`text-loop ${className}`.trim()} style={style}>
      <svg
        className="text-loop-svg"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={text}
      >
        <path
          ref={pathRef}
          id={pathId}
          d={d}
          fill="none"
          style={{ stroke: ribbon ? ribbonColor : "none" }}
          strokeWidth={ribbon ? ribbonWidth : 0}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <text ref={measureRef} className="text-loop-measure" style={textStyle} aria-hidden="true">
          {unit}
        </text>

        {Array.from({ length: copiesCount }, (_, i) => (
          <text
            key={i}
            className="text-loop-text"
            style={{ ...textStyle, fill: color }}
            dominantBaseline="central"
            aria-hidden="true"
          >
            <textPath
              ref={(el) => {
                copiesRef.current[i] = el
              }}
              href={`#${pathId}`}
              startOffset={0}
            >
              {unit}
            </textPath>
          </text>
        ))}
      </svg>
    </div>
  )
}

export default TextLoop
