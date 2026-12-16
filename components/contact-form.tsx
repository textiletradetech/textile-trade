"use client"

import { useState } from "react"
import { ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react"
import { PillButton } from "@/components/ui/pill-button"
import { SUPPORT_EMAIL } from "@/lib/site"
import { cn } from "@/lib/utils"

const field =
  "w-full rounded-[14px] bg-paper px-4 py-3.5 text-[15px] text-graphite shadow-[inset_0_0_0_1px_rgb(20_27_36/0.12)] transition-shadow duration-300 placeholder:text-mist/80 focus:shadow-[inset_0_0_0_1.5px_var(--sky)] focus:outline-none"

function Field({
  id,
  label,
  required,
  hint,
  children,
}: {
  id: string
  label: string
  required?: boolean
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-medium text-graphite">
        {label}
        {required && <span className="text-mist"> (required)</span>}
      </label>
      {children}
      {hint && <p className="text-[12px] text-mist">{hint}</p>}
    </div>
  )
}

// The site has no mail backend, so the form composes the message in the visitor's
// own email app rather than pretending to send it.
export function ContactForm() {
  const [opened, setOpened] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? "").trim()
    const body = [
      get("message"),
      "",
      "---",
      `Name: ${get("name")}`,
      get("company") && `Company: ${get("company")}`,
      `Email: ${get("email")}`,
      get("phone") && `Phone: ${get("phone")}`,
    ]
      .filter((line) => line !== "")
      .join("\n")
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(get("subject"))}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </Field>
        <Field id="company" label="Company">
          <input id="company" name="company" autoComplete="organization" className={field} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="email" label="Email" required>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </Field>
        <Field id="phone" label="Phone">
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </Field>
      </div>
      <Field id="subject" label="Subject" required>
        <input id="subject" name="subject" required className={field} />
      </Field>
      <Field id="message" label="Message" required>
        <textarea id="message" name="message" required rows={5} className={cn(field, "resize-y")} />
      </Field>

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[34ch] text-[13px] leading-relaxed text-mist">
          Opens your email app with the message ready to send to {SUPPORT_EMAIL}.
        </p>
        <PillButton type="submit" variant="graphite" size="lg" icon={<ArrowUpRight weight="bold" className="size-4" />}>
          Write to us
        </PillButton>
      </div>

      {opened && (
        <p role="status" className="flex items-start gap-3 rounded-2xl bg-sky/10 px-4 py-3 text-[14px] leading-relaxed">
          <EnvelopeSimple weight="light" className="mt-0.5 size-5 shrink-0 text-sky-strong" />
          Your email app should have opened with the message filled in. If it did not, write to {SUPPORT_EMAIL}{" "}
          directly.
        </p>
      )}
    </form>
  )
}
