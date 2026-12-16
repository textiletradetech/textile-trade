"use client"

import { createContext, useContext, useEffect, useRef } from "react"
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react"
import { ToneProvider } from "@/components/motion/tone"

const INK = "#006295"
const PAPER = "#f9fcfe"

const SeamContext = createContext<MotionValue<number>[] | null>(null)

// The home page is a colour-block story: brand blue, then white, then brand blue again.
// Each Seam drives one cross-fade; the fixed backdrop and the header both follow it.
export function HomeTone({ children }: { children: React.ReactNode }) {
  const toPaper = useMotionValue(0)
  const toInk = useMotionValue(0)
  const mix = useTransform(() => {
    const v = Math.max(0, Math.min(1, toPaper.get() - toInk.get()))
    // Smootherstep over the middle of the seam, so the in-between grey is brief.
    const x = Math.max(0, Math.min(1, (v - 0.2) / 0.6))
    return x * x * x * (x * (x * 6 - 15) + 10)
  })
  const background = useTransform(mix, [0, 1], [INK, PAPER])

  return (
    <SeamContext.Provider value={[toPaper, toInk]}>
      <ToneProvider value={mix}>
        <motion.div aria-hidden className="fixed inset-0 -z-10" style={{ backgroundColor: background }} />
        {children}
      </ToneProvider>
    </SeamContext.Provider>
  )
}

// A full-viewport breath between acts. The cross-fade is centred on it, so at the
// midpoint the screen holds nothing but a single thread being drawn through.
export function Seam({ index }: { index: 0 | 1 }) {
  const seams = useContext(SeamContext)
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.5", "end 0.5"] })
  const draw = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0, v * 1.4 - 0.2)))

  useEffect(() => {
    const target = seams?.[index]
    if (!target) return
    target.set(scrollYProgress.get())
    return scrollYProgress.on("change", (v) => target.set(v))
  }, [seams, index, scrollYProgress])

  return (
    <div ref={ref} aria-hidden className="relative h-[50vh]">
      <motion.div
        style={{ scaleY: draw }}
        className="absolute top-0 left-1/2 h-full w-px origin-top bg-gradient-to-b from-sky/0 via-sky/60 to-sky/0"
      />
    </div>
  )
}
