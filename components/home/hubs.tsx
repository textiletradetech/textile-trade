"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { Marquee } from "@/components/ui/marquee"
import { Reveal } from "@/components/motion/reveal"
import { CLUSTERS, PM_MITRA_PARKS, SECTORS, type SectorKey } from "@/lib/site"
import { INDIA_PATH, INDIA_VIEWBOX, projectIndia } from "@/lib/india-map"
import { EASE_OUT, EASE_UI } from "@/lib/motion"
import { cn } from "@/lib/utils"

type Filter = "all" | "parks" | SectorKey
type Active = { kind: "cluster" | "park"; i: number }

const POINTS = CLUSTERS.map((c) => ({ ...c, ...projectIndia(c.lat, c.lng) }))
const PARKS = PM_MITRA_PARKS.map((p) => ({ ...p, ...projectIndia(p.lat, p.lng) }))
const byName = (n: string) => POINTS.find((p) => p.name === n)!

// Label offsets for the crowded pairs: [side, dy]. Anything missing defaults to right, dy 5.
// LABELS-START
const LABELS: Record<string, ["l" | "r", number]> = {
  Surat: ["l", 2],
  Navsari: ["l", 16],
  Mumbai: ["l", 5],
  Indore: ["r", -6],
  Dhar: ["l", 14],
  Kanpur: ["l", 4],
  Lucknow: ["r", -2],
  Erode: ["r", -2],
  Tiruppur: ["l", 12],
  Ahmedabad: ["l", 2],
  Bhilwara: ["l", 5],
  Ichalkaranji: ["l", 5],
  Kalaburagi: ["r", 5],
}
// LABELS-END

const ROUTES = [
  ["Surat", "Tiruppur"],
  ["Surat", "Ludhiana"],
  ["Ahmedabad", "Kanpur"],
  ["Mumbai", "Delhi-NCR"],
  ["Bhilwara", "Erode"],
  ["Ichalkaranji", "Kanpur"],
  ["Surat", "Bhilwara"],
  ["Mumbai", "Ichalkaranji"],
  ["Kolkata", "Delhi-NCR"],
  ["Kolkata", "Tiruppur"],
  ["Indore", "Surat"],
  ["Indore", "Kolkata"],
] as const

const arc = (a: string, b: string) => {
  const p = byName(a)
  const q = byName(b)
  const dx = q.x - p.x
  const dy = q.y - p.y
  const bend = 0.22
  return `M ${p.x} ${p.y} Q ${(p.x + q.x) / 2 - dy * bend} ${(p.y + q.y) / 2 + dx * bend} ${q.x} ${q.y}`
}

const label = (name: string, x: number, y: number) => {
  const [side, dy] = LABELS[name] ?? ["r", 5]
  return { x: side === "l" ? x - 14 : x + 14, y: y + dy, anchor: side === "l" ? "end" : "start" } as const
}

const CHIPS: { key: Filter; name: string }[] = [
  { key: "all", name: "All" },
  ...SECTORS.map((s) => ({ key: s.key as Filter, name: s.name })),
  { key: "parks", name: "PM MITRA parks" },
]

export function Hubs() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState<Filter>("all")
  const [active, setActive] = useState<Active>({ kind: "cluster", i: POINTS.findIndex((p) => p.name === "Surat") })
  const [touched, setTouched] = useState(false)
  const mapRef = useRef<HTMLDivElement>(null)
  const inView = useInView(mapRef, { amount: 0.3 })

  useEffect(() => {
    if (touched || !inView) return
    const id = setInterval(() => setActive((a) => ({ kind: "cluster", i: (a.i + 1) % POINTS.length })), 2800)
    return () => clearInterval(id)
  }, [touched, inView])

  const matches = (sectors: readonly SectorKey[]) => filter === "all" || (filter !== "parks" && sectors.includes(filter))
  const pick = (a: Active) => {
    setTouched(true)
    setActive(a)
  }
  const choose = (f: Filter) => {
    setTouched(true)
    setFilter(f)
    if (f === "parks") setActive({ kind: "park", i: 0 })
    else {
      const ok = (s: readonly SectorKey[]) => f === "all" || s.includes(f)
      if (active.kind === "park" || !ok(POINTS[active.i].sectors))
        setActive({ kind: "cluster", i: Math.max(0, POINTS.findIndex((p) => ok(p.sectors))) })
    }
  }

  const parksOn = filter === "parks"
  const cluster = active.kind === "cluster" ? POINTS[active.i] : null
  const park = active.kind === "park" ? PARKS[active.i] : null
  const detailKey = cluster?.name ?? `park-${park!.name}`

  return (
    <section id="hubs" aria-labelledby="hubs-title" className="relative scroll-mt-24 overflow-hidden text-ink">
      <div className="fade-x py-10 md:py-14">
        <Marquee pauseOnHover className="[--duration:60s] [--gap:3.5rem]">
          {CLUSTERS.map((c) => (
            <span key={c.name} className="text-[clamp(2.5rem,6vw,5.5rem)] font-extralight tracking-[-0.04em] text-ink/15">
              {c.name}
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 pt-12 pb-24 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] md:gap-16 md:px-10 md:pt-20 md:pb-40">
        <div className="flex flex-col justify-center">
          <Reveal>
            <h2 id="hubs-title" className="max-w-[14ch] display-lg">
              India&apos;s textile map, one tap apart.
            </h2>
            <p className="mt-6 max-w-[44ch] lede text-mist">
              Major clusters by sector, and the seven PM MITRA parks being built to grow the trade. Search any of them from your phone.
            </p>
          </Reveal>

          <div role="group" aria-label="Filter the map" className="mt-10 flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-pressed={filter === c.key}
                onClick={() => choose(c.key)}
                className={cn(
                  "rounded-full px-4 py-2 text-[13px] transition-colors duration-500 ease-ui",
                  filter === c.key
                    ? "bg-ink text-fog"
                    : "text-graphite shadow-[inset_0_0_0_1px_rgb(44_170_217/0.25)] hover:text-ink",
                )}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[132px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={detailKey}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                {cluster ? (
                  <>
                    <p className="text-[clamp(2rem,3.6vw,3rem)] font-light tracking-[-0.035em]">{cluster.name}</p>
                    <p className="mt-2 text-[17px] text-ink-deep">{cluster.specialty}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {cluster.sectors.map((k) => (
                        <li key={k} className="rounded-full px-3 py-1 text-[12px] text-mist shadow-[inset_0_0_0_1px_rgb(44_170_217/0.2)]">
                          {SECTORS.find((s) => s.key === k)!.name}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <>
                    <p className="text-[12px] tracking-[0.14em] text-ink-deep uppercase">PM MITRA park</p>
                    <p className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-light tracking-[-0.035em]">{park!.name}</p>
                    <p className="mt-2 text-[17px] text-mist">{park!.state}</p>
                    <p className="mt-2 text-[15px] text-ink-deep">{park!.status}</p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div role="group" aria-label={parksOn ? "PM MITRA parks" : "Textile hubs"} className="mt-6 flex flex-wrap gap-2">
            {parksOn
              ? PARKS.map((p, i) => (
                  <button
                    key={p.name}
                    type="button"
                    aria-pressed={active.kind === "park" && active.i === i}
                    onClick={() => pick({ kind: "park", i })}
                    className={cn(
                      "rounded-full px-4 py-2 text-[13px] transition-colors duration-500 ease-ui",
                      active.kind === "park" && active.i === i
                        ? "bg-ink text-fog"
                        : "text-graphite shadow-[inset_0_0_0_1px_rgb(44_170_217/0.25)] hover:text-ink",
                    )}
                  >
                    {p.name}, {p.state}
                  </button>
                ))
              : POINTS.map((p, i) => {
                  const on = active.kind === "cluster" && active.i === i
                  return (
                    <button
                      key={p.name}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick({ kind: "cluster", i })}
                      className={cn(
                        "rounded-full px-4 py-2 text-[13px] transition-[color,opacity] duration-500 ease-ui",
                        on ? "bg-ink text-fog" : "text-graphite shadow-[inset_0_0_0_1px_rgb(44_170_217/0.25)] hover:text-ink",
                        !matches(p.sectors) && !on && "opacity-40",
                      )}
                    >
                      {p.name}
                    </button>
                  )
                })}
          </div>
        </div>

        <div ref={mapRef} className="relative mx-auto w-full max-w-[420px] md:max-w-none">
          <svg
            viewBox={`0 0 ${INDIA_VIEWBOX.width} ${INDIA_VIEWBOX.height}`}
            className="h-auto w-full"
            role="img"
            aria-label="Map of India showing major textile clusters and the seven PM MITRA parks"
          >
            <path
              d={INDIA_PATH}
              className="fill-ink/[0.06] stroke-ink/35"
              strokeWidth={1}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            {ROUTES.map(([a, b], i) => (
              <g key={`${a}-${b}`}>
                <path d={arc(a, b)} className="stroke-ink/15" strokeWidth={1} fill="none" />
                {!reduce && (
                  <motion.path
                    d={arc(a, b)}
                    className="stroke-ink"
                    strokeWidth={1.5}
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                    animate={
                      inView
                        ? { pathLength: [0, 0.35, 0], pathOffset: [0, 0.65, 1], opacity: [0, 1, 0] }
                        : { opacity: 0 }
                    }
                    transition={{ duration: 3.2, delay: i * 0.7, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
                  />
                )}
              </g>
            ))}

            {PARKS.map((p, i) => {
              const on = active.kind === "park" && active.i === i
              const s = on ? 8 : 5.5
              const l = label(p.name, p.x, p.y)
              return (
                <g
                  key={p.name}
                  onClick={() => {
                    setFilter("parks")
                    pick({ kind: "park", i })
                  }}
                  className="cursor-pointer"
                  opacity={parksOn || on ? 1 : 0.55}
                >
                  <circle cx={p.x} cy={p.y} r={16} fill="transparent" />
                  {on && !reduce && (
                    <motion.circle
                      cx={p.x}
                      cy={p.y}
                      fill="none"
                      className="stroke-sky-soft"
                      initial={{ r: 8, opacity: 0.9 }}
                      animate={{ r: 30, opacity: 0 }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  {/* Plain path: motion treats x/y on SVG as transforms, which threw the marker off the map. */}
                  <path
                    d={`M ${p.x} ${p.y - s * 1.4} L ${p.x + s * 1.4} ${p.y} L ${p.x} ${p.y + s * 1.4} L ${p.x - s * 1.4} ${p.y} Z`}
                    fill="none"
                    strokeWidth={1.75}
                    className={on ? "stroke-ink-deep" : "stroke-ink"}
                  />
                  {(parksOn || on) && (
                    <text x={l.x} y={l.y} textAnchor={l.anchor} className="fill-ink-deep text-[17px]">
                      {p.name}
                    </text>
                  )}
                </g>
              )
            })}

            {POINTS.map((p, i) => {
              const on = active.kind === "cluster" && active.i === i
              const hit = matches(p.sectors)
              const l = label(p.name, p.x, p.y)
              return (
                <g
                  key={p.name}
                  onMouseEnter={() => pick({ kind: "cluster", i })}
                  onClick={() => pick({ kind: "cluster", i })}
                  className="cursor-pointer transition-opacity duration-500"
                  opacity={hit || on ? 1 : 0.25}
                >
                  <circle cx={p.x} cy={p.y} r={18} fill="transparent" />
                  {on && !reduce && (
                    <motion.circle
                      cx={p.x}
                      cy={p.y}
                      fill="none"
                      className="stroke-ink"
                      initial={{ r: 8, opacity: 0.9 }}
                      animate={{ r: 30, opacity: 0 }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    initial={false}
                    animate={{ r: on ? 8 : 4.5 }}
                    transition={{ duration: 0.5, ease: EASE_UI }}
                    className={on ? "fill-ink-deep" : "fill-ink"}
                  />
                  <text
                    x={l.x}
                    y={l.y}
                    textAnchor={l.anchor}
                    className={cn("text-[17px] transition-[fill] duration-500", on ? "fill-ink-deep" : "fill-graphite")}
                  >
                    {p.name}
                  </text>
                </g>
              )
            })}
          </svg>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-mist">
            <li className="flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <circle cx="6" cy="6" r="4.5" className="fill-ink" />
              </svg>
              Textile cluster
            </li>
            <li className="flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <rect x="3" y="3" width="6" height="6" transform="rotate(45 6 6)" fill="none" strokeWidth="1.5" className="stroke-ink" />
              </svg>
              PM MITRA park (7 approved, 2023)
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
