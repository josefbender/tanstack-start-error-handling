import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
