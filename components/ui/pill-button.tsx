import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Pill CTA with the trailing icon seated in its own circle ("button in button").
const pill = cva(
  "group/pill relative inline-flex items-center justify-between gap-3 rounded-full whitespace-nowrap font-medium tracking-[-0.01em] transition-[transform,background-color,box-shadow,color] duration-500 ease-ui active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky",
  {
    variants: {
      variant: {
        sky: "bg-fog text-ink hover:bg-white shadow-[0_8px_24px_-12px_rgb(0_0_0/0.35)]",
        fog: "bg-fog text-ink hover:bg-white",
        graphite: "bg-ink text-fog hover:bg-ink-deep",
        "ghost-ink": "bg-white/[0.06] text-fog shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] hover:bg-white/[0.1]",
        "ghost-paper":
          "bg-graphite/[0.04] text-graphite shadow-[inset_0_0_0_1px_rgb(20_27_36/0.12)] hover:bg-graphite/[0.07]",
      },
      size: {
        md: "h-11 pl-5 pr-1.5 text-[14px]",
        lg: "h-[52px] pl-6 pr-2 text-[15px]",
      },
    },
    defaultVariants: { variant: "sky", size: "md" },
  },
)

const iconCircle = cva(
  "flex shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-ui group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-px group-hover/pill:scale-105",
  {
    variants: {
      variant: {
        sky: "bg-ink/10",
        fog: "bg-ink/[0.07]",
        graphite: "bg-white/10",
        "ghost-ink": "bg-white/10",
        "ghost-paper": "bg-graphite/[0.07]",
      },
      size: { md: "size-8", lg: "size-9" },
    },
    defaultVariants: { variant: "sky", size: "md" },
  },
)

export type PillButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof pill> & {
    asChild?: boolean
    icon?: React.ReactNode
  }

export function PillButton({ className, variant, size, asChild, icon, children, ...props }: PillButtonProps) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp className={cn(pill({ variant, size }), !icon && "px-6", className)} {...props}>
      {asChild ? (
        children
      ) : (
        <>
          <span>{children}</span>
          {icon && <span className={iconCircle({ variant, size })}>{icon}</span>}
        </>
      )}
    </Comp>
  )
}

export function PillIcon({
  variant,
  size,
  children,
}: VariantProps<typeof iconCircle> & { children: React.ReactNode }) {
  return <span className={iconCircle({ variant, size })}>{children}</span>
}
