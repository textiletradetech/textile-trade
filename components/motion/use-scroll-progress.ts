"use client"

import type { RefObject } from "react"
import { useScroll, useTransform, type UseScrollOptions } from "motion/react"

// Scroll progress driven on the JS side. Motion's native ScrollTimeline acceleration
// mis-maps keyframes whose input range is a sub-range of 0..1 (values rebound past the
// end of the range), so every scroll-linked effect on the site reads from this instead.
export function useScrollProgress(target: RefObject<HTMLElement | null>, offset: UseScrollOptions["offset"]) {
  const { scrollYProgress } = useScroll({ target, offset })
  return useTransform(scrollYProgress, (v) => v)
}
