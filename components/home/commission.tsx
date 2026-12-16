"use client"

import { useRef, useState } from "react"
import NumberFlow from "@number-flow/react"
import { motion, useMotionValueEvent, useTransform } from "motion/react"
import { useScrollProgress } from "@/components/motion/use-scroll-progress"
import { useSnapPoints } from "@/components/motion/snap"

const commissionSnaps = (el: HTMLElement, vh: number) => [0, (el.offsetHeight - vh) * 0.82]

const POINTS = [
  "No brokerage on sales, orders or connections.",
  "The platform never holds your payment or your goods.",
  "Contact details are shared only when you both connect.",
]

// "2-5%" is struck through, then the figure rolls down to 0 (Number Flow, driven by scroll).
export function Commission() {
  const ref = useRef<HTMLElement>(null)
  const progress = useScrollProgress(ref, ["start start", "end end"])
  useSnapPoints(ref, commissionSnaps)
  const strike = useTransform(progress, [0.05, 0.3], [0, 1])
  const [value, setValue] = useState(5)

  useMotionValueEvent(progress, "change", (v) => {
    const next = Math.max(0, Math.min(5, Math.round(5 - ((v - 0.3) / 0.35) * 5)))
    setValue((prev) => (prev === next ? prev : next))
  })

  const settled = useTransform(progress, [0.62, 0.72], [0, 1])
  const settledY = useTransform(progress, [0.62, 0.75], [24, 0])

  return (
    <section ref={ref} aria-labelledby="commission-title" className="relative h-[180vh] text-graphite">
      <div className="sticky top-0 flex h-[100dvh] items-center">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr] md:px-10">
          <div>
            <p className="relative inline-block text-[clamp(1.4rem,2.4vw,2rem)] font-light tracking-[-0.02em] text-mist">
              The usual cut: 2-5%
              <motion.span
                aria-hidden
                style={{ scaleX: strike }}
                className="absolute top-1/2 left-0 h-[2px] w-full origin-left bg-sky"
              />
            </p>
            <h2 id="commission-title" className="mt-4 flex items-baseline">
              <span className="sr-only">0% commission on Textile Trade.</span>
              <span
                aria-hidden
                className="text-[clamp(8rem,22vw,19rem)] leading-[0.85] font-extralight tracking-[-0.07em] tabular-nums"
              >
                <NumberFlow value={value} suffix="%" transformTiming={{ duration: 700, easing: "cubic-bezier(0.16,1,0.3,1)" }} />
              </span>
            </h2>
            <motion.p style={{ opacity: settled, y: settledY }} className="mt-6 max-w-[30ch] lede text-mist">
              Commission on every deal. The platform never takes a cut.
            </motion.p>
          </div>

          <motion.ul style={{ opacity: settled, y: settledY }} className="flex flex-col gap-6 md:pl-12">
            {POINTS.map((point) => (
              <li key={point} className="border-t border-graphite/10 pt-5 text-[17px] leading-relaxed">
                {point}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
