"use client"

import { createContext, useContext, useState } from "react"
import { motionValue, useMotionValueEvent, type MotionValue } from "motion/react"

export type Tone = "ink" | "paper"

// 0 = ink, 1 = paper. Provided by pages whose background changes on scroll.
const ToneContext = createContext<MotionValue<number> | null>(null)

// Stable stand-in so the hook order never changes when no provider exists.
const FALLBACK = motionValue(0)

export const ToneProvider = ToneContext.Provider

export function useTone(fallback: Tone): Tone {
  const mix = useContext(ToneContext)
  const [tone, setTone] = useState<Tone>(() => (mix ? (mix.get() > 0.5 ? "paper" : "ink") : fallback))

  useMotionValueEvent(mix ?? FALLBACK, "change", (v) => {
    if (!mix) return
    const next = v > 0.5 ? "paper" : "ink"
    setTone((prev) => (prev === next ? prev : next))
  })

  return mix ? tone : fallback
}
