import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Faq } from "@/components/faq"
import { FAQS } from "@/lib/faqs"
import { SocialLinks } from "@/components/social-links"
import { Reveal } from "@/components/motion/reveal"
import { ADDRESS, LEGAL_NAME, SUPPORT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about Textile Trade, GST verification or your account? WhatsApp or email the team in Surat.",
}


export default function ContactPage() {
  return (
    <>
      <Header tone="paper" />
      <main className="bg-paper text-graphite">
        <div className="mx-auto max-w-[1200px] px-6 pt-36 pb-20 md:px-10 md:pt-44 md:pb-28">
          <Reveal>
            <h1 className="max-w-[14ch] display-lg">Talk to the team in Surat.</h1>
            <p className="mt-6 max-w-[46ch] lede text-mist">
              Questions about your account, GST verification or listing your business. We reply within 24 hours.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto grid max-w-[1200px] gap-16 px-6 pb-28 md:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <Reveal className="flex flex-col gap-10">
            <div>
              <h2 className="text-[13px] font-medium">Email</h2>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="mt-2 inline-block text-[22px] font-light tracking-[-0.02em] underline decoration-graphite/20 underline-offset-[6px] transition-colors hover:decoration-sky"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
            <div>
              <h2 className="text-[13px] font-medium">WhatsApp</h2>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[22px] font-light tracking-[-0.02em] underline decoration-graphite/20 underline-offset-[6px] transition-colors hover:decoration-sky"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </div>
            <div>
              <h2 className="text-[13px] font-medium">Office</h2>
              <address className="mt-2 text-[17px] leading-relaxed text-mist not-italic">
                {LEGAL_NAME}
                <br />
                {ADDRESS[0]}
                <br />
                {ADDRESS[1]}
              </address>
            </div>
            <div>
              <h2 className="text-[13px] font-medium">Hours</h2>
              <p className="mt-2 text-[17px] leading-relaxed text-mist">Monday to Saturday, 9:00 AM to 6:00 PM IST</p>
            </div>
            <div>
              <h2 className="text-[13px] font-medium">Connect with us</h2>
              <SocialLinks className="mt-3" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="bezel">
            <div className="bg-paper-raised p-6 bezel-core md:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>

        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 pb-32 md:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <Reveal>
            <h2 className="max-w-[12ch] display-md">Questions we hear most.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  )
}
