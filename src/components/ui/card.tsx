import { cn } from "@/lib/utils"

function Card({
  className,
  variant = "default",
  hover = true,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "default" | "glass" | "gradient" | "dark" | "glass-dark"
  hover?: boolean
}) {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-xl overflow-hidden transition-all duration-300",
        variant === "default" &&
          "bg-card text-card-foreground ring-1 ring-foreground/10",
        variant === "glass" && "glass-card",
        variant === "gradient" &&
          "bg-gradient-to-br from-[#000000]/5 via-white to-[#000000]/5 dark:from-white/5 dark:via-black dark:to-white/5 ring-1 ring-[#000000]/10 dark:ring-white/10",
        variant === "dark" && "bg-[#000000] text-white dark:bg-white dark:text-black",
        variant === "glass-dark" &&
          "bg-white/5 backdrop-blur-lg text-white ring-1 ring-white/10",
        hover &&
          variant !== "dark" &&
          "hover:shadow-lg hover:shadow-[#000000]/5 dark:hover:shadow-white/5 hover:-translate-y-0.5",
        hover &&
          variant === "dark" &&
          "hover:shadow-xl hover:shadow-black/20 dark:hover:shadow-white/20 hover:-translate-y-0.5",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("p-6 pb-0", className)}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-display text-lg font-semibold leading-snug",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("p-6 pt-4", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center p-6 pt-0",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
}
