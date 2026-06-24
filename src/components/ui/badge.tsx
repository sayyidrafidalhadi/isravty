import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-3 py-0.5 text-xs font-medium whitespace-nowrap transition-all [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default:
          "bg-[#000000] text-white border-transparent dark:bg-white dark:text-black",
        secondary:
          "bg-[#FAFAF9] text-[#666666] border-[#EAEAEA] dark:bg-[#111111] dark:text-[#888888] dark:border-[#222222]",
        destructive:
          "bg-red-50 text-red-600 border-red-200",
        outline:
          "border-[#000000]/20 text-[#000000] bg-transparent dark:border-white/20 dark:text-white",
        gold:
          "bg-[#000000]/10 text-[#000000] border-[#000000]/20 dark:bg-white/10 dark:text-white dark:border-white/20",
        ghost:
          "border-transparent text-[#666666] hover:bg-[#F5F5F5] dark:text-[#888888] dark:hover:bg-[#222222]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
