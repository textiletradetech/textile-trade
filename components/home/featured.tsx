import { Reveal } from "@/components/motion/reveal"

// shortcut: placeholder content, replace with real press and partner names (only ones that have actually featured us) before launch.
const SLOTS = [1, 2, 3, 4, 5]

export function Featured() {
  return (
    <section id="featured" aria-labelledby="featured-title" className="relative text-fog">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <h2 id="featured-title" className="max-w-[16ch] display-md">
            Featured in.
          </h2>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-5">
          {SLOTS.map((n, i) => (
            <li key={n} className="last:col-span-2 md:last:col-span-1">
              <Reveal delay={i * 0.05}>
                <div className="flex h-24 items-center justify-center rounded-[20px] border border-dashed border-white/20 px-4 text-center text-[15px] tracking-[0.02em] text-haze">
                  Publication name
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[15px] text-haze">Press and partner mentions will appear here.</p>
      </div>
    </section>
  )
}
