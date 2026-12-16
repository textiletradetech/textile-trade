import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HomeTone, Seam } from "@/components/motion/home-tone"
import { Hero } from "@/components/home/hero"
import { FactsBand } from "@/components/home/facts-band"
import { Sectors } from "@/components/home/sectors"
import { Commission } from "@/components/home/commission"
import { Modules } from "@/components/home/modules"
import { TaxonomyExplorer } from "@/components/home/taxonomy-explorer"
import { Journey } from "@/components/home/journey"
import { Personas } from "@/components/home/personas"
import { Testimonials } from "@/components/home/testimonials"
import { Milestones } from "@/components/home/milestones"
import { Gallery } from "@/components/home/gallery"
import { HomeFaq } from "@/components/home/home-faq"
import { Featured } from "@/components/home/featured"
import { Trust } from "@/components/home/trust"
import { Hubs } from "@/components/home/hubs"
import { DownloadCta } from "@/components/home/download-cta"

// A colour-block story in three acts: blue (the material), white (how it works), blue (the network).
export default function HomePage() {
  return (
    <HomeTone>
      <Header tone="ink" />
      <main>
        <Hero />
        <FactsBand />

        <Seam index={0} />

        <Sectors />
        <Commission />
        <Modules />
        <TaxonomyExplorer />
        <Journey />
        <Personas />
        <Testimonials />
        <Milestones />
        <Gallery />
        <HomeFaq />

        <Seam index={1} />

        <Featured />
        <Trust />
        <Hubs />
        <DownloadCta />
      </main>
      <div className="h-6 md:h-10" />
      <Footer />
    </HomeTone>
  )
}
