"use client"

import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { Plus } from "@phosphor-icons/react"

import type { FaqItem } from "@/lib/faqs"
export type { FaqItem }

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <AccordionPrimitive.Root type="single" collapsible className="border-t border-graphite/10">
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.q} value={item.q} className="border-b border-graphite/10">
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] font-light tracking-[-0.015em] text-graphite outline-none focus-visible:text-sky-strong">
              {item.q}
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-graphite/[0.05] transition-transform duration-500 ease-ui group-data-[state=open]:rotate-45">
                <Plus weight="light" className="size-4" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="max-w-[60ch] pb-6 text-[16px] leading-relaxed text-mist">{item.a}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  )
}
