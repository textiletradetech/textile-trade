"use client"

import { useEffect, useId, useRef, useState, type RefObject } from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

type Side = "top" | "bottom" | "left" | "right" | "center"

// Where on a rect the beam attaches, and which way it travels there.
const ANCHOR: Record<Side, { point: (r: DOMRect) => [number, number]; dir: [number, number] }> = {
  top: { point: (r) => [r.left + r.width / 2, r.top], dir: [0, 1] },
  bottom: { point: (r) => [r.left + r.width / 2, r.bottom], dir: [0, 1] },
  left: { point: (r) => [r.left, r.top + r.height / 2], dir: [1, 0] },
  right: { point: (r) => [r.right, r.top + r.height / 2], dir: [1, 0] },
  center: { point: (r) => [r.left + r.width / 2, r.top + r.height / 2], dir: [0, 1] },
}

// How long to keep re-measuring after the endpoints change, so the beam rides
// along with layout animations instead of snapping to where things used to be.
const TRACK_MS = 1100

// Adapted from Magic UI's Animated Beam: a hairline between two elements with a short
// light travelling along it. Endpoints are looked up at measure time (not held in refs),
// so the beam always attaches to whatever is currently selected.
type AnimatedBeamProps = {
  className?: string
  containerRef: RefObject<HTMLElement | null>
  from: () => Element | null | undefined
  to: () => Element | null | undefined
  // Any value that changes when either endpoint moves to a different element.
  watch?: unknown
  fromSide?: Side
  toSide?: Side
  // Optional element the beam must clear: it drops into its lane above this element,
  // then runs straight to the target (keeps the line out of text between the ends).
  laneAbove?: () => Element | null | undefined
  duration?: number
  delay?: number
}

export function AnimatedBeam({
  className,
  containerRef,
  from,
  to,
  watch,
  fromSide = "bottom",
  toSide = "top",
  laneAbove,
  duration = 3.2,
  delay = 0,
}: AnimatedBeamProps) {
  const id = useId()
  const [d, setD] = useState("")
  const [size, setSize] = useState({ w: 0, h: 0 })
  const getters = useRef({ from, to, laneAbove })
  getters.current = { from, to, laneAbove }

  useEffect(() => {
    const update = () => {
      const c = containerRef.current?.getBoundingClientRect()
      const a = getters.current.from()?.getBoundingClientRect()
      const b = getters.current.to()?.getBoundingClientRect()
      if (!c || !a || !b) {
        setD("")
        return
      }
      setSize((s) => (s.w === c.width && s.h === c.height ? s : { w: c.width, h: c.height }))
      const [sx, sy] = ANCHOR[fromSide].point(a)
      const [ex, ey] = ANCHOR[toSide].point(b)
      const [dsx, dsy] = ANCHOR[fromSide].dir
      const [dex, dey] = ANCHOR[toSide].dir
      // Tangent length scales with the distance along each end's direction of travel.
      const k1 = Math.max(24, Math.abs(dsx ? ex - sx : ey - sy) * 0.55)
      const k2 = Math.max(24, Math.abs(dex ? ex - sx : ey - sy) * 0.55)
      const x0 = sx - c.left
      const y0 = sy - c.top
      const x3 = ex - c.left
      const y3 = ey - c.top
      const lane = getters.current.laneAbove?.()?.getBoundingClientRect()
      let next: string
      if (lane && dsy && dey) {
        const gy = Math.min(lane.top - c.top - 14, y3)
        const k = Math.max(24, (gy - y0) * 0.55)
        next = `M ${x0},${y0} C ${x0},${y0 + k} ${x3},${gy - k} ${x3},${gy} L ${x3},${y3}`
      } else {
        next = `M ${x0},${y0} C ${x0 + dsx * k1},${y0 + dsy * k1} ${x3 - dex * k2},${y3 - dey * k2} ${x3},${y3}`
      }
      setD((prev) => (prev === next ? prev : next))
    }

    let raf = 0
    const start = performance.now()
    const track = () => {
      update()
      if (performance.now() - start < TRACK_MS) raf = requestAnimationFrame(track)
    }
    raf = requestAnimationFrame(track)

    const ro = new ResizeObserver(update)
    if (containerRef.current) ro.observe(containerRef.current)
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [containerRef, watch, fromSide, toSide])

  const horizontal = ANCHOR[fromSide].dir[0] === 1

  return (
    <svg
      aria-hidden
      fill="none"
      width={size.w}
      height={size.h}
      viewBox={`0 0 ${size.w} ${size.h}`}
      className={cn("pointer-events-none absolute top-0 left-0 overflow-visible", className)}
    >
      <path d={d} stroke="currentColor" strokeOpacity={0.16} strokeWidth={1} />
      <path d={d} stroke={`url(#${id})`} strokeWidth={1.5} strokeLinecap="round" />
      <defs>
        <motion.linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
          animate={
            horizontal
              ? { x1: ["0%", "100%"], x2: ["-10%", "90%"], y1: ["0%", "0%"], y2: ["0%", "0%"] }
              : { x1: ["0%", "0%"], x2: ["0%", "0%"], y1: ["0%", "100%"], y2: ["-10%", "90%"] }
          }
          transition={{ duration, delay, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 0.6 }}
        >
          <stop stopColor="#37abde" stopOpacity="0" />
          <stop offset="0.5" stopColor="#37abde" />
          <stop offset="1" stopColor="#7ad1f7" stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  )
}
