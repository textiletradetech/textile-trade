"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useTransform } from "motion/react"
import { useScrollProgress } from "@/components/motion/use-scroll-progress"
import { ArrowDown } from "@phosphor-icons/react"
import { SilkWeave } from "@/components/webgl/silk-weave"
import { KineticText } from "@/components/motion/reveal"
import { SmartDownloadButton } from "@/components/smart-download-button"
import { PillIcon } from "@/components/ui/pill-button"
import { EASE_OUT } from "@/lib/motion"
import { useSnapPoints } from "@/components/motion/snap"

const heroSnaps = (el: HTMLElement, vh: number) => [0, (el.offsetHeight - vh) * 0.72]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const scrollYProgress = useScrollProgress(ref, ["start start", "end end"])
  useSnapPoints(ref, heroSnaps)

  const weave = useTransform(scrollYProgress, [0.08, 0.7], [0, 1])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const copyY = useTransform(scrollYProgress, [0, 0.3], [0, -80])
  const copyBlur = useTransform(scrollYProgress, [0.05, 0.3], ["blur(0px)", "blur(10px)"])
  const lineOpacity = useTransform(scrollYProgress, [0.42, 0.58, 0.88, 1], [0, 1, 1, 0])
  const lineY = useTransform(scrollYProgress, [0.42, 0.6], [40, 0])

  return (
    <section ref={ref} className="relative h-[170vh] text-fog">
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        <SilkWeave weave={weave} />

        <motion.div
          style={{ opacity: copyOpacity, y: copyY, filter: copyBlur }}
          className="relative mx-auto flex h-full max-w-[1200px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-24"
        >
          <KineticText
            as="h1"
            onMount
            delay={0.6}
            text="India's textile trade, woven into one network."
            emphasis={["woven"]}
            className="max-w-[22ch] display-xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 1.5, ease: EASE_OUT }}
            className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-[44ch] lede text-haze">
              Verified manufacturers, wholesalers, traders, retailers and brokers across every cluster. Chat, share catalogues and close deals with zero commission.
            </p>
            <div className="flex flex-wrap gap-3">
              <SmartDownloadButton size="lg" />
              <Link
                href="#features"
                className="group/pill inline-flex h-[52px] items-center gap-3 rounded-full bg-white/[0.06] pr-2 pl-6 text-[15px] font-medium tracking-[-0.01em] text-fog shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] transition-colors duration-500 ease-ui hover:bg-white/[0.1] active:scale-[0.98]"
              >
                Explore features
                <PillIcon variant="ghost-ink" size="lg">
                  <ArrowDown weight="bold" className="size-4" />
                </PillIcon>
              </Link>
            </div>
          </motion.div>
        </motion.div>

        <motion.p
          aria-hidden
          style={{ opacity: lineOpacity, y: lineY }}
          className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto max-w-[22ch] -translate-y-1/2 px-6 text-center display-lg"
        >
          Every node a verified business. Every conversation a lead.
        </motion.p>
      </div>
    </section>
  )
}
