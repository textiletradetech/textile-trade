import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HomeTone, Seam } from "@/components/motion/home-tone"
import { Hero } from "@/components/home/hero"
import { Sectors } from "@/components/home/sectors"
import { Modules } from "@/components/home/modules"
import { TaxonomyExplorer } from "@/components/home/taxonomy-explorer"
import { Journey } from "@/components/home/journey"
import { Personas } from "@/components/home/personas"
import { Testimonials } from "@/components/home/testimonials"
import { Milestones } from "@/components/home/milestones"
import { HomeFaq } from "@/components/home/home-faq"
import { Hubs } from "@/components/home/hubs"
import { DownloadCta } from "@/components/home/download-cta"

// A colour-block story in three acts: blue (the material), white (how it works), blue (the network).
export default function HomePage() {
  return (
    <HomeTone>
      <Header tone="paper" />
      <main>
        <Hero />

        <Seam index={0} />

        <Sectors />
        <Modules />
        <TaxonomyExplorer />
        <Journey />
        <Personas />
        <Testimonials />
        <Milestones />
        <HomeFaq />

        <Seam index={1} />

        <Hubs />
        <DownloadCta />
      </main>
      <div className="h-6 md:h-10" />
      <Footer />
    </HomeTone>
  )
}
