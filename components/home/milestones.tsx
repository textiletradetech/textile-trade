import { Reveal } from "@/components/motion/reveal"
import { MILESTONES } from "@/lib/content"

const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })

export function Milestones() {
  return (
    <section id="milestones" aria-labelledby="milestones-title" className="relative text-graphite">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-40">
        <Reveal>
          <h2 id="milestones-title" className="max-w-[16ch] display-lg">
            News and milestones.
          </h2>
        </Reveal>

        <ol className="mt-14 border-l border-graphite/15 md:mt-20 md:ml-[calc(25%-1px)]">
          {MILESTONES.map((m, i) => (
            <li key={m.date} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
              <span aria-hidden className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-sky-strong" />
              {/* Outside Reveal: its transform/filter would become the containing block and pull the date onto the dot. */}
              <time
                dateTime={m.date}
                className="block text-[13px] tracking-[0.08em] text-sky-strong uppercase md:absolute md:top-1 md:right-full md:mr-10 md:text-right md:whitespace-nowrap"
              >
                {fmt.format(new Date(m.date))}
              </time>
              <Reveal delay={i * 0.04}>
                <h3 className="mt-2 text-[clamp(1.4rem,2vw,1.75rem)] leading-[1.15] font-light tracking-[-0.025em] md:mt-0">
                  {m.title}
                </h3>
                <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-mist">{m.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
