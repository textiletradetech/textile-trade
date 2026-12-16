"use client"

import { useEffect, useRef } from "react"
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react"
import { Reveal } from "@/components/motion/reveal"
import { categoryCount, subcategoryCount } from "@/lib/taxonomy"
import { CLUSTERS, LANGUAGES } from "@/lib/site"
import { EASE_OUT } from "@/lib/motion"

function Ticker({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reduce = useReducedMotion()
  // Always start at 0 so server and client render the same text, then settle after mount.
  const value = useMotionValue(0)
  const text = useTransform(value, (v) => `${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (reduce) {
      value.set(to)
      return
    }
    if (!inView) return
    const controls = animate(value, to, { duration: 1.8, ease: EASE_OUT })
    return () => controls.stop()
  }, [inView, reduce, to, value])

  return <motion.span ref={ref}>{text}</motion.span>
}

const FACTS = [
  { value: <>0%</>, label: "Commission on every deal, on every order, forever." },
  { value: <Ticker to={subcategoryCount} />, label: `Subcategories across ${categoryCount} categories, so buyers find exactly you.` },
  { value: <Ticker to={CLUSTERS.length} />, label: "Major textile clusters, from Ludhiana to Tiruppur and Kolkata." },
  { value: <Ticker to={LANGUAGES.length} />, label: `Languages: ${LANGUAGES.join(", ")}.` },
]

export function FactsBand() {
  return (
    <section aria-label="Textile Trade at a glance" className="relative text-fog">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-14 px-6 py-24 md:grid-cols-4 md:px-10 md:py-32">
        {FACTS.map((fact, i) => (
          <Reveal
            key={i}
            delay={i * 0.08}
            className="flex flex-col gap-5 border-white/10 pr-6 md:border-l md:pl-8 md:first:border-l-0 md:first:pl-0"
          >
            <span className="text-[clamp(3rem,6vw,5rem)] leading-none font-extralight tracking-[-0.05em] tabular-nums">
              {fact.value}
            </span>
            <span className="max-w-[24ch] text-[14px] leading-relaxed text-haze">{fact.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
