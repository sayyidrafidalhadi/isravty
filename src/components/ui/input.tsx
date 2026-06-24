import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-xl border border-[#EAEAEA] bg-white px-3.5 py-2 text-sm transition-all duration-200 outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-[#999999] focus-visible:border-[#000000] focus-visible:ring-2 focus-visible:ring-[#000000]/10 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#FAFAF9] disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
