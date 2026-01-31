import * as React from "react"
import { cn } from "@/lib/utils"

const Timeline = React.forwardRef<
  HTMLOListElement,
  React.HTMLAttributes<HTMLOListElement>
>(({ className, ...props }, ref) => (
  <div className={cn("relative w-full py-10", className)}>
    {/* Linha Central: Esquerda no Mobile, Centro no Desktop */}
    <div className="absolute left-4 md:left-1/2 top-0 h-full w-px bg-muted " />
    <ol ref={ref} className="flex flex-col w-full" {...props} />
  </div>
))
Timeline.displayName = "Timeline"

const TimelineItem = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement> & {
    date?: string
    title?: string
    description?: React.ReactNode
    icon?: React.ReactNode
    status?: "default" | "success" | "danger" | "warning"
    position?: "left" | "right"
  }
>(({ className, date, title, description, icon, status = "default", position = "right", children, ...props }, ref) => {
  
  const statusColor = {
    default: " ",
    success: "bg-emerald-500 text-white",
    danger: "bg-red-500 text-white",
    warning: "bg-amber-500 text-white",
  }

  return (
    <li
      ref={ref}
      className={cn(
        "relative mb-8 w-full md:w-1/2", 
        
      
        "ml-10 pl-4 md:ml-0", 

        // Desktop - LADO ESQUERDO
        position === "left" && "md:mr-auto md:pr-8 md:text-right md:pl-0",
        
        // Desktop - LADO DIREITO
        position === "right" && "md:ml-auto md:pl-8 md:text-left",

        className
      )}
      {...props}
    >
      {/* Ícone / Bolinha */}
      <div className={cn(
        "absolute top-0 flex h-8 w-8 items-center justify-center rounded-full ring-8",
        statusColor[status],
        
        // Posição no Mobile (Sempre na esquerda da linha)
        "left-[-34px]", 
        
        // Posição no Desktop (Varia pelo lado)
        position === "left" ? "md:left-auto md:-right-4" : "md:-left-4"
      )}>
        {icon || <div className="h-3 w-3 rounded-full bg-current" />}
      </div>

      {/* Conteúdo de Texto */}
      <div className="flex flex-col gap-2">
        {date && (
          <span className="text-sm font-semibold text-muted-foreground">
            {date}
          </span>
        )}
        {title && <h3 className="text-lg font-bold leading-none tracking-tight">{title}</h3>}
        {description && (
          <div className="text-sm text-mute">
            {description}
          </div>
        )}
        {children}
      </div>
    </li>
  )
})
TimelineItem.displayName = "TimelineItem"

export { Timeline, TimelineItem }