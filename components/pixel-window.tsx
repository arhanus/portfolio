import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface PixelWindowProps {
  title: string
  children: ReactNode
  /** Orange title bar (focused window) vs tan (inactive). */
  active?: boolean
  className?: string
  bodyClassName?: string
  as?: "div" | "article" | "section"
  id?: string
}

/** Retro-OS window: stepped corners, ink border, hard offset shadow, title bar with pixel buttons. */
export function PixelWindow({
  title,
  children,
  active = false,
  className,
  bodyClassName,
  as: Tag = "div",
  id,
}: PixelWindowProps) {
  return (
    <Tag id={id} className={cn("pixel-shadow h-full", className)}>
      <div className="pixel-clip bg-ink p-[2px] h-full">
        <div className="pixel-clip bg-window flex flex-col h-full">
          <div
            className={cn(
              "flex items-center justify-between gap-3 border-b-2 border-ink px-3 py-1.5",
              active ? "bg-signal" : "bg-tan",
            )}
          >
            <span className="font-pixel text-sm font-semibold truncate">{title}</span>
            <span className="flex gap-1 shrink-0" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2.5 border-2 border-ink bg-window" />
              ))}
            </span>
          </div>
          <div className={cn("flex-1 p-5 md:p-6", bodyClassName)}>{children}</div>
        </div>
      </div>
    </Tag>
  )
}
