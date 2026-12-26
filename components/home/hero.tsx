"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowDown } from "@phosphor-icons/react"
import { SilkWeave } from "@/components/webgl/silk-weave"
import { KineticText } from "@/components/motion/reveal"
import { SmartDownloadButton } from "@/components/smart-download-button"
import { PillIcon } from "@/components/ui/pill-button"
import { EASE_OUT } from "@/lib/motion"

export function Hero() {
  return (
    <section className="relative h-[100dvh] min-h-[640px] text-ink">
      <div className="relative h-full overflow-hidden">
        <SilkWeave />

        <div className="relative mx-auto flex h-full max-w-[1200px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-24">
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
            <p className="max-w-[44ch] lede text-ink-deep">
              Verified manufacturers, wholesalers, traders, retailers and brokers across every cluster. Chat, share catalogues and close deals with zero commission.
            </p>
            <div className="flex flex-wrap gap-3">
              <SmartDownloadButton variant="graphite" size="lg" />
              <Link
                href="#features"
                className="group/pill inline-flex h-[52px] items-center gap-3 rounded-full bg-ink/[0.06] pr-2 pl-6 text-[15px] font-medium tracking-[-0.01em] text-ink-deep shadow-[inset_0_0_0_1px_rgb(44_170_217/0.25)] transition-colors duration-500 ease-ui hover:bg-ink/[0.12] active:scale-[0.98]"
              >
                Explore features
                <PillIcon variant="sky" size="lg">
                  <ArrowDown weight="bold" className="size-4" />
                </PillIcon>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
