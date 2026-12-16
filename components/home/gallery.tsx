import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

type Tile = { src: string; alt: string; caption: string; span: string; pos?: string }

// shortcut: placeholder content, replace with real event and team photos before launch.
// The owner can swap any src below for their own photo; keep alt text accurate.
const TILES: Tile[] = [
  { src: "/images/editorial/loom-warp.webp", alt: "Warp threads running down a loom in a weaving mill", caption: "On the loom", span: "md:col-span-2 md:row-span-2" },
  { src: "/app/chat.webp", alt: "Textile Trade app chat list showing a voice message", caption: "Chat with your trade", span: "md:row-span-2", pos: "object-top" },
  { src: "/images/editorial/swatch-hands.webp", alt: "Two hands feeling folded blue fabric swatches", caption: "Feel the fabric", span: "md:row-span-2" },
  { src: "/images/editorial/yarn-cones.webp", alt: "Rows of white yarn cones on racks in a spinning mill", caption: "Spinning", span: "md:col-span-2" },
  { src: "/images/editorial/fabric-bolts.webp", alt: "Folded blue and white fabric stacked on wooden shelves", caption: "The fabric room", span: "md:col-span-2" },
  { src: "/images/editorial/weave-macro.webp", alt: "Close-up of a pale woven cloth", caption: "The weave", span: "" },
  { src: "/images/editorial/dye-house.webp", alt: "Lengths of dyed fabric hanging in a processing house", caption: "Processing", span: "" },
  { src: "/images/editorial/sarees-shelf.webp", alt: "Folded silk sarees stacked on dark wooden shelves", caption: "Sarees", span: "" },
  { src: "/images/editorial/zari-macro.webp", alt: "Silver zari embroidery on deep navy silk", caption: "Zari", span: "" },
]

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative text-graphite">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 md:px-10 md:pb-40">
        <Reveal>
          <h2 id="gallery-title" className="max-w-[16ch] display-lg">
            Inside the trade.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-flow-dense auto-rows-[180px] grid-cols-2 gap-3 md:mt-20 md:auto-rows-[200px] md:grid-cols-4">
          {TILES.map((t, i) => (
            <Reveal key={t.src} delay={(i % 4) * 0.05} className={cn("bezel", t.span)}>
              <figure className="group relative size-full overflow-hidden bezel-core bg-ink text-fog">
                <img
                  src={t.src}
                  alt={t.alt}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                    t.pos,
                  )}
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-ink/0" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-[13px] tracking-[0.04em] md:p-5">{t.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
