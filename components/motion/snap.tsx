"use client"

import { createContext, useContext, useEffect, useState, type RefObject } from "react"
import { useLenis } from "lenis/react"
import Snap from "lenis/snap"

const SnapContext = createContext<Snap | null>(null)

// Slide-to-slide scrolling for the pinned sections: once a wheel or trackpad nudge stops,
// the page glides to the next slide in that direction, so nobody is left scrolling through
// a pinned section wondering if anything will happen. Touch keeps native scrolling (Lenis
// snap ignores touchmove), so phones rely on the shorter sections instead.
export function SnapProvider({ children }: { children: React.ReactNode }) {
  const lenis = useLenis()
  const [snap, setSnap] = useState<Snap | null>(null)

  useEffect(() => {
    if (!lenis) return
    const s = new Snap(lenis, {
      type: "lock",
      debounce: 140,
      // A slide up to one screen away counts as "next"; further than that, scroll stays free.
      distanceThreshold: "100%",
      duration: 0.9,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    })
    setSnap(s)
    return () => {
      s.destroy()
      setSnap(null)
    }
  }, [lenis])

  return <SnapContext.Provider value={snap}>{children}</SnapContext.Provider>
}

// Registers snap points for a section. `points` returns offsets in px from the section's top
// and must be a stable (module-level) function; points are re-measured whenever the page resizes.
export function useSnapPoints(
  ref: RefObject<HTMLElement | null>,
  points: (el: HTMLElement, vh: number) => number[],
) {
  const snap = useContext(SnapContext)

  useEffect(() => {
    const el = ref.current
    if (!snap || !el) return
    let remove: (() => void)[] = []
    const measure = () => {
      remove.forEach((r) => r())
      const top = el.getBoundingClientRect().top + window.scrollY
      const vh = window.innerHeight
      // Lenis adds the last wheel delta before picking "next", so points closer than about a
      // third of a screen get skipped. Keep only the first of any close pair; it shows both.
      const kept: number[] = []
      for (const v of points(el, vh).sort((a, b) => a - b)) {
        if (!kept.length || v - kept[kept.length - 1] > vh * 0.35) kept.push(v)
      }
      remove = kept.map((v) => snap.add(Math.round(top + v)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    return () => {
      ro.disconnect()
      remove.forEach((r) => r())
    }
  }, [snap, ref, points])
}
