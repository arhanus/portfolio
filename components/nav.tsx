"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { IndieButton } from "@/components/indie-button"
import { PixelIcon } from "@/components/pixel-icons"

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

// Placeholder: drop a PDF at public/resume.pdf and this link starts working.
export const RESUME_HREF = "/resume.pdf"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5">
        <a href="#top" className="flex items-center gap-2 font-pixel text-lg font-bold">
          <span className="grid size-7 place-items-center border-2 border-ink bg-signal" aria-hidden="true">
            <PixelIcon name="star" className="size-4" />
          </span>
          Arhan Us
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "px-3 py-1.5 font-pixel text-base border-2 border-transparent hover:border-ink",
                  active === id && "border-ink bg-signal",
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <IndieButton href={RESUME_HREF} download size="sm" className="hidden sm:inline-flex">
            <PixelIcon name="download" className="size-4" />
            Download resume
          </IndieButton>
          <button
            type="button"
            className="grid size-10 place-items-center border-2 border-ink bg-window md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <PixelIcon name={open ? "x" : "menu"} className="size-5" />
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t-2 border-ink bg-window md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-pixel text-lg border-b border-tan"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <IndieButton href={RESUME_HREF} download size="sm">
                <PixelIcon name="download" className="size-4" />
                Download resume
              </IndieButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
