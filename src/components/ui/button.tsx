import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#000000]/50 dark:focus-visible:ring-white/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[#000000] text-white hover:bg-[#000000] dark:bg-white dark:text-black dark:hover:bg-[#E5E5E5] shadow-sm hover:shadow-md hover:shadow-[#000000]/20 dark:hover:shadow-white/20 active:scale-[0.97]",
        outline:
          "border-2 border-[#000000]/20 text-[#000000] hover:bg-[#000000]/5 hover:border-[#000000]/40 dark:border-white/20 dark:text-white dark:hover:bg-white/10 dark:hover:border-white/40 active:scale-[0.97]",
        secondary:
          "bg-[#FAFAF9] text-[#1A1A1A] hover:bg-[#F0F0EE] dark:bg-[#111111] dark:text-[#E0E0E0] dark:hover:bg-[#1A1A1A] ring-1 ring-[#1A1A1A]/5 dark:ring-white/10 active:scale-[0.97]",
        ghost:
          "text-[#666666] hover:text-[#1A1A1A] hover:bg-[#F5F5F5] dark:text-[#888888] dark:hover:text-white dark:hover:bg-[#222222] active:scale-[0.97]",
        glass:
          "glass text-[#1A1A1A] dark:text-[#E0E0E0] hover:bg-white/30 active:scale-[0.97]",
        "glass-light":
          "glass border-white/30 text-white hover:bg-white/20 active:scale-[0.97]",
        gold:
          "bg-gradient-to-r from-[#000000] to-[#000000] text-white hover:from-[#000000] hover:to-[#A88530] dark:from-white dark:to-white dark:text-black dark:hover:from-[#E5E5E5] dark:hover:to-[#E5E5E5] shadow-sm hover:shadow-md hover:shadow-[#000000]/30 dark:hover:shadow-white/30 active:scale-[0.97]",
        link: "text-[#000000] dark:text-white underline-offset-4 hover:underline",
        destructive:
          "bg-red-50 text-red-600 hover:bg-red-100 active:scale-[0.97]",
      },
      size: {
        default: "h-9 px-4 gap-1.5",
        xs: "h-7 px-2.5 gap-1 text-xs rounded-lg",
        sm: "h-8 px-3 gap-1.5 text-xs rounded-lg",
        lg: "h-11 px-6 gap-2 text-base",
        xl: "h-13 px-8 gap-2.5 text-lg rounded-2xl",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
