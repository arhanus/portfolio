import { cn } from "@/lib/utils"
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react"

type Common = {
  variant?: "primary" | "secondary"
  size?: "sm" | "md" | "lg"
}
type ButtonProps = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type LinkProps = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

const base =
  "inline-flex items-center justify-center gap-2 font-pixel font-semibold border-2 border-ink " +
  "shadow-[4px_4px_0_0_var(--ink)] transition-[transform,box-shadow] duration-100 ease-[steps(2)] " +
  "hover:-translate-y-0.5 hover:shadow-[4px_6px_0_0_var(--ink)] " +
  "active:translate-x-1 active:translate-y-1 active:shadow-[0_0_0_0_var(--ink)] " +
  "disabled:opacity-60 disabled:pointer-events-none cursor-pointer"

const variants = {
  primary: "bg-signal text-ink",
  secondary: "bg-window text-ink",
}
const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-6 py-3 text-lg",
}

/** Pixel-style button. Pass `href` to render a real link with the same look. */
export function IndieButton(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", className, ...rest } = props
  const cls = cn(base, variants[variant], sizes[size], className)
  if ("href" in rest && rest.href !== undefined) {
    return <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} />
  }
  return <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} />
}
