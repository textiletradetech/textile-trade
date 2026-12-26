"use client"

import { useRef } from "react"
import { motion, useTransform, type MotionValue } from "motion/react"
import { useScrollProgress } from "@/components/motion/use-scroll-progress"
import { Reveal } from "@/components/motion/reveal"
import { useSnapPoints } from "@/components/motion/snap"
import { SECTORS, type SectorKey } from "@/lib/site"

const COPY: Record<
  SectorKey,
  { detail: string; clusters: string[]; fix: string; image: string; alt: string }
> = {
  yarn: {
    detail:
      "Spinning mills turn cotton, polyester, viscose, wool and jute into yarn, thread and zari, the first link of the chain. India is one of the world's largest cotton producers, with large spinning bases such as Bhilwara and Tamil Nadu, and most of its jute mills along the Hooghly near Kolkata.",
    clusters: ["Surat", "Coimbatore", "Ludhiana", "Bhilwara", "Ahmedabad", "Kolkata"],
    fix: "Spinning mills and yarn dealers list under Yarns, Threads & Zari, from natural and man-made yarn to zari.",
    image: "/images/editorial/yarn-cones.webp",
    alt: "Rows of white yarn cones on racks receding down a spinning mill hall",
  },
  fabric: {
    detail:
      "Yarn becomes fabric on looms and knitting machines. Most of India's cloth comes off powerlooms in hubs like Surat, Bhiwandi and Ichalkaranji, while Tiruppur and Ludhiana knit the country's T-shirts and winter wear.",
    clusters: ["Surat", "Bhiwandi", "Ichalkaranji", "Tiruppur", "Erode", "Ahmedabad", "Bhilwara", "Panipat"],
    fix: "Weaving units by loom type (rapier, airjet, waterjet, hand looms), knitting units, and grey and finished fabric traders.",
    image: "/images/editorial/loom-warp.webp",
    alt: "Warp threads stretching toward the reed of an industrial loom",
  },
  processing: {
    detail:
      "Grey fabric is dyed, printed and finished, then embroidered or embellished. Surat and Ahmedabad are among the country's largest processing centres, backed by a wide base of embroidery and digital printing units.",
    clusters: ["Surat", "Ahmedabad", "Tiruppur", "Erode", "Jetpur", "Pali"],
    fix: "Dyeing, printing and digital printing mills under Processing House, plus embroidery and value addition units.",
    image: "/images/editorial/dye-house.webp",
    alt: "Lengths of freshly dyed multicolour fabric hanging in a dye house",
  },
  garments: {
    detail:
      "Fabric is cut and stitched into sarees, menswear, womenswear and home furnishings, then moves through wholesale markets to retail. Tiruppur leads knitwear, Delhi-NCR and Indore make readymade garments, and Kolkata is a centre for hosiery and innerwear.",
    clusters: ["Mumbai", "Bengaluru", "Tiruppur", "Delhi-NCR", "Kolkata", "Ludhiana", "Indore", "Jaipur"],
    fix: "Manufacturers, wholesalers and retailers across Men's Wear, Women's Wear, Home Textile & Furnishing and Technical Textile.",
    image: "/images/editorial/fabric-bolts.webp",
    alt: "Folded blue and grey fabric stacked on shelves in a wholesale store",
  },
}

// Sticky stack: each card pins, and the ones beneath it recede as the next arrives
// (the taste-skill sticky-stack pattern, ported from GSAP to Motion).
// Snap to the heading, then to each card the moment it lands at its sticky top.
// Card tops come from summed heights, since a stuck element's own offset moves with scroll.
const sectorSnaps = (el: HTMLElement) => {
  const stack = el.querySelector<HTMLElement>("[data-stack]")
  if (!stack) return [0]
  let y = stack.offsetTop
  return [
    0,
    ...Array.from(stack.children as HTMLCollectionOf<HTMLElement>).map((card) => {
      const at = y - parseFloat(getComputedStyle(card).top)
      y += card.offsetHeight
      return at
    }),
  ]
}

export function Sectors() {
  const ref = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const progress = useScrollProgress(ref, ["start start", "end end"])
  useSnapPoints(sectionRef, sectorSnaps)

  return (
    <section ref={sectionRef} id="sectors" aria-labelledby="sectors-title" className="relative scroll-mt-24 text-graphite">
      <div className="mx-auto max-w-[1200px] px-6 pt-8 pb-16 md:px-10 md:pb-24">
        <Reveal>
          <h2 id="sectors-title" className="max-w-[16ch] display-lg">
            Four sectors. One supply chain.
          </h2>
        </Reveal>
      </div>

      <div ref={ref} data-stack className="relative mx-auto max-w-[1200px] px-4 md:px-10">
        {SECTORS.map((sector, i) => (
          <Card key={sector.key} name={sector.name} card={COPY[sector.key]} index={i} total={SECTORS.length} progress={progress} />
        ))}
      </div>
      <div className="h-[12vh]" />
    </section>
  )
}

function Card({
  name,
  card,
  index,
  total,
  progress,
}: {
  name: string
  card: (typeof COPY)[SectorKey]
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = index / total
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * 0.04])
  const dim = useTransform(progress, [start + 1 / total, Math.min(1, start + 2 / total)], [0, 0.35])
  const imageScale = useTransform(progress, [start - 1 / total, start + 1 / total], [1.12, 1])

  return (
    <div className="sticky flex h-[74vh] items-start md:h-[80vh]" style={{ top: `calc(11vh + ${index * 18}px)` }}>
      <motion.article style={{ scale }} className="relative w-full origin-top bezel">
        <div className="grid overflow-hidden bg-paper-raised bezel-core md:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-between gap-10 p-7 md:p-12">
            <div>
              <h3 className="max-w-[18ch] text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.1] font-light tracking-[-0.03em]">
                {name}
              </h3>
              <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-mist">{card.detail}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {card.clusters.map((c) => (
                  <li key={c} className="rounded-full bg-graphite/[0.05] px-3 py-1 text-[13px]">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-graphite/10 pt-6">
              <p className="text-[13px] font-medium text-sky-strong">On Textile Trade</p>
              <p className="mt-2 max-w-[40ch] text-[17px] leading-relaxed">{card.fix}</p>
            </div>
          </div>
          <div className="relative h-56 overflow-hidden md:h-auto md:min-h-[440px]">
            <motion.img
              src={card.image}
              alt={card.alt}
              loading="lazy"
              decoding="async"
              style={{ scale: imageScale }}
              className="absolute inset-0 size-full object-cover saturate-[0.85]"
            />
          </div>
        </div>
        <motion.div
          aria-hidden
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 rounded-[28px] bg-paper"
        />
      </motion.article>
    </div>
  )
}
