import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

type Persona = {
  name: string
  needs: string
  delivers: string
  image?: { src: string; alt: string }
  span: string
}

const PERSONAS: Persona[] = [
  {
    name: "Manufacturers (Plant & Machinery)",
    needs: "Steady bulk demand, full machine capacity and buyers beyond the home market.",
    delivers: "Direct exposure to wholesale distributors, traders and mill buyers across India, without a large field sales team.",
    image: { src: "/images/editorial/dye-house.webp", alt: "Lengths of dyed fabric hanging in a processing house" },
    span: "md:col-span-3",
  },
  {
    name: "Wholesalers",
    needs: "Factory prices, fresh seasonal designs and retail buyers who pay on time.",
    delivers: "Source straight from verified weaving and processing mills and move bulk lots faster.",
    span: "md:col-span-3",
  },
  {
    name: "Traders",
    needs: "Fast-moving grey and finished stock, transparent rates and reliable dispatch.",
    delivers: "Compare mill offers across clusters, share catalogues in chat and close deals directly.",
    image: { src: "/images/editorial/swatch-hands.webp", alt: "Hands inspecting folded textile fabric swatches" },
    span: "md:col-span-2",
  },
  {
    name: "Retailers",
    needs: "New collections, small and medium lots, and delivery you can rely on.",
    delivers: "Reach the original makers in Surat, Ahmedabad and Tiruppur without the trip.",
    image: { src: "/images/editorial/sarees-shelf.webp", alt: "Folded silk sarees stacked on dark wooden shelves" },
    span: "md:col-span-2",
  },
  {
    name: "Agents, Aadhat & Brokers",
    needs: "A wider client list, dependable mills and fresh leads from bulk buyers.",
    delivers: "A dedicated profile type for bridging certified mills with buyers across India, built for long relationships.",
    image: { src: "/images/editorial/zari-macro.webp", alt: "Silver zari embroidery on deep navy silk" },
    span: "md:col-span-2",
  },
]

export function Personas() {
  return (
    <section aria-labelledby="personas-title" className="relative text-graphite">
      <div className="mx-auto max-w-[1200px] px-6 pt-24 pb-8 md:px-10 md:pt-40">
        <Reveal>
          <h2 id="personas-title" className="max-w-[16ch] display-lg">
            One network, five kinds of business.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-3 md:mt-20 md:grid-cols-6">
          {PERSONAS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06} className={cn("bezel", p.span)}>
              <article
                tabIndex={0}
                className={cn(
                  "group relative flex min-h-[380px] flex-col justify-end overflow-hidden bezel-core outline-none md:min-h-[440px]",
                  p.image ? "bg-ink text-fog" : "bg-gradient-to-br from-sky/20 via-paper-raised to-paper-raised",
                )}
              >
                {p.image && (
                  <>
                    <img
                      src={p.image.src}
                      alt={p.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover saturate-[0.55] transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/0" />
                  </>
                )}
                <div className="relative p-7 md:p-9">
                  <h3 className="max-w-[18ch] text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.1] font-light tracking-[-0.03em]">
                    {p.name}
                  </h3>
                  <p className={cn("mt-3 max-w-[40ch] text-[15px] leading-relaxed", p.image ? "text-haze" : "text-mist")}>
                    {p.needs}
                  </p>
                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-ui md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-visible:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p
                        className={cn(
                          "mt-5 max-w-[42ch] border-t pt-5 text-[16px] leading-relaxed",
                          p.image ? "border-white/15" : "border-graphite/10",
                        )}
                      >
                        {p.delivers}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
