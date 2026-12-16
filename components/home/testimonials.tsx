import { Reveal } from "@/components/motion/reveal"

// shortcut: placeholder content, replace with real customer testimonials (with written permission) before launch.
const TESTIMONIALS = [1, 2, 3].map((n) => ({
  id: n,
  quote: "Add a customer's own words here, with their permission.",
  name: "Customer name",
  meta: "Business type · City",
}))

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative text-graphite">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 md:px-10 md:pb-40">
        <Reveal>
          <h2 id="testimonials-title" className="max-w-[16ch] display-lg">
            What traders say.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-3 md:mt-20 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.06} className="bezel">
              <figure className="flex h-full min-h-[280px] flex-col justify-between bezel-core bg-paper-raised p-7 md:p-9">
                <p className="mb-4 text-[11px] tracking-[0.12em] text-sky-strong uppercase">Placeholder, not a real quote</p>
                <blockquote className="text-[clamp(1.2rem,1.6vw,1.4rem)] leading-snug font-light tracking-[-0.02em]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-graphite/10 pt-5">
                  <span aria-hidden className="size-10 shrink-0 rounded-full bg-graphite/[0.06]" />
                  <span>
                    <span className="block text-[15px]">{t.name}</span>
                    <span className="block text-[14px] text-mist">{t.meta}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
