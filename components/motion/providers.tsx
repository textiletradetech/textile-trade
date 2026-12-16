"use client"

import { MotionConfig } from "motion/react"
import { ReactLenis } from "lenis/react"
import { SnapProvider } from "@/components/motion/snap"

// Lenis honours prefers-reduced-motion on its own (respectReducedMotion defaults to true),
// so the tree is identical on server and client.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1.25, anchors: { offset: -24 } }}>
        <SnapProvider>{children}</SnapProvider>
      </ReactLenis>
    </MotionConfig>
  )
}
