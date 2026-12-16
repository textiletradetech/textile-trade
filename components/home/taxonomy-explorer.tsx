"use client"

import { useRef, useState } from "react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { Check, SealCheck } from "@phosphor-icons/react"
import { AnimatedBeam } from "@/components/ui/animated-beam"
import { Reveal } from "@/components/motion/reveal"
import { businessTypes, categories, categoryCount, subcategoryCount, type Category } from "@/lib/taxonomy"
import { EASE_OUT, EASE_UI } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function TaxonomyExplorer() {
  const [typeIndex, setTypeIndex] = useState(1)
  const type = businessTypes[typeIndex]
  const [category, setCategory] = useState<Category>("Weaving")
  const [picked, setPicked] = useState<string[]>(["Rapier Looms", "Airjet Looms"])

  const containerRef = useRef<HTMLDivElement>(null)
  // Beam endpoints are found by data attribute at measure time, so they always track
  // the current selection (motion caches ref callbacks from first mount).
  const find = (attr: string, value?: string) => () =>
    containerRef.current?.querySelector(value === undefined ? `[${attr}]` : `[${attr}="${CSS.escape(value)}"]`)
  const lastPick = picked[picked.length - 1]
  const selectionKey = `${typeIndex}|${category}|${picked.join(",")}`

  const chooseType = (i: number) => {
    setTypeIndex(i)
    const first = businessTypes[i].categories.includes(category) ? category : businessTypes[i].categories[0]
    chooseCategory(first)
  }
  const chooseCategory = (c: Category) => {
    setCategory(c)
    setPicked((prev) => {
      const kept = prev.filter((s) => (categories[c] as readonly string[]).includes(s))
      return kept.length ? kept : [categories[c][0]]
    })
  }
  const toggle = (s: string) =>
    setPicked((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))

  return (
    <section aria-labelledby="network-title" className="relative text-graphite">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-40">
        <Reveal>
          <h2 id="network-title" className="max-w-[17ch] display-lg">
            Organised the way the trade already works.
          </h2>
          <p className="mt-6 max-w-[52ch] lede text-mist">
            {businessTypes.length} business types, {categoryCount} categories, {subcategoryCount} subcategories. Pick
            yours and see how buyers will find you.
          </p>
        </Reveal>

        <div ref={containerRef} className="relative mt-16 md:mt-20">
          {/* Beams sit under the content: the thread tucks beneath other options and surfaces at the selected one. */}
          <div className="hidden text-graphite lg:block">
            <AnimatedBeam
              containerRef={containerRef}
              from={find("data-beam-type", type.name)}
              to={find("data-beam-cat", category)}
              laneAbove={find("data-beam-lane")}
              watch={selectionKey}
              fromSide="bottom"
              toSide="center"
            />
            <AnimatedBeam
              containerRef={containerRef}
              from={find("data-beam-row", category)}
              to={lastPick ? find("data-beam-chip", `${category}::${lastPick}`) : find("data-beam-chips")}
              watch={selectionKey}
              fromSide="right"
              toSide="left"
              delay={0.6}
            />
            <AnimatedBeam
              containerRef={containerRef}
              from={find("data-beam-chips")}
              to={find("data-beam-card")}
              watch={selectionKey}
              fromSide="right"
              toSide="left"
              delay={1.2}
            />
          </div>
          <LayoutGroup>
            <div role="radiogroup" aria-label="Business type" className="flex flex-wrap gap-2">
              {businessTypes.map((t, i) => (
                <button
                  key={t.name}
                  data-beam-type={t.name}
                  type="button"
                  role="radio"
                  aria-checked={i === typeIndex}
                  onClick={() => chooseType(i)}
                  className={cn(
                    "relative rounded-full px-5 py-3 text-[14px] transition-colors duration-500 ease-ui",
                    i === typeIndex ? "text-fog" : "text-mist hover:text-graphite",
                  )}
                >
                  {i === typeIndex && (
                    <motion.span
                      layoutId="type-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ duration: 0.5, ease: EASE_UI }}
                    />
                  )}
                  {i !== typeIndex && (
                    <span className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgb(20_27_36/0.12)]" />
                  )}
                  <span className="relative">{t.name}</span>
                </button>
              ))}
            </div>

            <div className="mt-14 grid gap-10 md:mt-24 md:grid-cols-[260px_1fr] lg:grid-cols-[260px_1fr_340px] lg:gap-16">
              <div>
                <p data-beam-lane className="relative pl-6 text-[13px] text-mist">
                  Categories for {type.short.toLowerCase()}s
                </p>
                <div role="radiogroup" aria-label="Category" className="mt-4 flex flex-col">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {type.categories.map((c) => (
                      <motion.button
                        layout
                        key={c}
                        data-beam-row={c}
                        type="button"
                        role="radio"
                        aria-checked={c === category}
                        onClick={() => chooseCategory(c)}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{ duration: 0.5, ease: EASE_UI }}
                        className={cn(
                          "relative border-b border-graphite/[0.08] py-3 pl-6 text-left text-[15px] transition-colors duration-300",
                          c === category ? "text-graphite" : "text-mist hover:text-graphite",
                        )}
                      >
                        <span
                          data-beam-cat={c}
                          className={cn(
                            "absolute top-1/2 left-1 size-2 -translate-y-1/2 rounded-full transition-[background-color,box-shadow] duration-300",
                            c === category ? "bg-sky shadow-[0_0_0_4px_rgb(55_171_222/0.18)]" : "bg-graphite/15",
                          )}
                        />
                        {c}
                      </motion.button>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div>
                <p className="relative text-[13px] text-mist">{category}: pick what you make or trade</p>
                <div data-beam-chips className="mt-4 flex flex-wrap gap-2">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {categories[category].map((s, i) => {
                      const on = picked.includes(s)
                      return (
                        <motion.button
                          layout
                          key={`${category}-${s}`}
                          data-beam-chip={`${category}::${s}`}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(s)}
                          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={{ opacity: 0, transition: { duration: 0.15 } }}
                          transition={{ duration: 0.6, delay: i * 0.025, ease: EASE_OUT }}
                          className={cn(
                            "relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] transition-colors duration-300",
                            on
                              ? "bg-[#dcedf6] text-graphite shadow-[inset_0_0_0_1px_rgb(55_171_222/0.5)]"
                              : "bg-paper text-mist shadow-[inset_0_0_0_1px_rgb(20_27_36/0.1)] hover:text-graphite",
                          )}
                        >
                          {on && <Check weight="bold" className="size-3.5 text-sky-strong" />}
                          {s}
                        </motion.button>
                      )
                    })}
                  </AnimatePresence>
                </div>
              </div>

              <div data-beam-card className="relative md:col-span-2 lg:col-span-1">
                <ProfileCard typeShort={type.short} category={category} picked={picked} />
              </div>
            </div>
          </LayoutGroup>

        </div>
      </div>
    </section>
  )
}

function ProfileCard({ typeShort, category, picked }: { typeShort: string; category: Category; picked: string[] }) {
  const shown = picked.slice(0, 4)
  return (
    <div className="bezel">
      <div className="bg-paper-raised p-6 bezel-core" aria-live="polite">
        <div className="flex items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-sky text-[15px] font-medium text-ink">
            YB
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 font-medium">
              Your Business
              <SealCheck weight="fill" className="size-[18px] shrink-0 text-sky" aria-label="GST verified" />
            </p>
            <p className="text-[13px] text-mist">Surat, Gujarat</p>
          </div>
        </div>
        <dl className="mt-6 grid gap-4 border-t border-graphite/[0.08] pt-5 text-[14px]">
          <div className="flex justify-between gap-4">
            <dt className="text-mist">Type</dt>
            <dd>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={typeShort}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block"
                >
                  {typeShort}
                </motion.span>
              </AnimatePresence>
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-mist">Category</dt>
            <dd className="text-right">{category}</dd>
          </div>
        </dl>
        <div className="mt-5 flex min-h-[36px] flex-wrap gap-1.5">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((s) => (
              <motion.span
                layout
                key={s}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: EASE_UI }}
                className="rounded-full bg-graphite/[0.05] px-3 py-1.5 text-[12px]"
              >
                {s}
              </motion.span>
            ))}
            {picked.length > shown.length && (
              <motion.span layout key="more" className="rounded-full px-2 py-1.5 text-[12px] text-mist">
                +{picked.length - shown.length}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-6 flex items-center gap-2 rounded-2xl bg-sky/10 px-4 py-3 text-[13px] text-graphite">
          <SealCheck weight="fill" className="size-4 shrink-0 text-sky-strong" />
          Blue badge after instant GSTIN validation
        </p>
      </div>
    </div>
  )
}
