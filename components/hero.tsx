import { IndieButton } from "@/components/indie-button"
import { PixelIcon, type PixelIconName } from "@/components/pixel-icons"
import { PixelWindow } from "@/components/pixel-window"

const SOCIALS: { icon: PixelIconName; href: string; label: string }[] = [
  { icon: "github", href: "https://github.com/arhanus", label: "GitHub" },
  { icon: "linkedin", href: "https://www.linkedin.com/in/arhan-us-48539a249/", label: "LinkedIn" },
  { icon: "x", href: "https://x.com/arhanus", label: "X (Twitter)" },
  { icon: "mail", href: "mailto:usa@oregonstate.edu", label: "Email" },
]

const LINES = ["Hi! I'm Arhan,", "CS Student and", "Full-Stack Dev"]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-28 pt-16 md:pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="text-center lg:text-left">
          <h1 className="hero-shadow mb-8 text-[2rem] font-bold leading-[1.15] text-signal min-[400px]:text-4xl sm:text-5xl md:text-7xl">
            <span className="sr-only">{LINES.join(" ")}</span>
            {LINES.map((line, i) => (
              <span key={line} className="block" aria-hidden="true">
                <span className="type-in inline-block" style={{ animationDelay: `${i * 0.7}s` }}>
                  {line}
                </span>
                {i === LINES.length - 1 && <span className="cursor-blink" />}
              </span>
            ))}
          </h1>

          <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground lg:mx-0 md:text-xl">
            I build full-stack web applications with a focus on clean architecture, performance, and thoughtful user
            experience.
          </p>

          <div className="mb-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <IndieButton href="#projects" size="lg">
              View my work
              <PixelIcon name="arrow" className="size-5" />
            </IndieButton>
            <IndieButton href="#contact" size="lg" variant="secondary">
              Get in touch
            </IndieButton>
          </div>

          <ul className="flex justify-center gap-3 lg:justify-start">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-12 place-items-center border-2 border-ink bg-window shadow-[3px_3px_0_0_var(--ink)] transition-[transform,box-shadow,background-color] duration-100 ease-[steps(2)] hover:-translate-y-0.5 hover:bg-signal active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                >
                  <PixelIcon name={s.icon} className="size-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <PixelWindow title="status.txt" active className="mx-auto h-auto w-full max-w-sm">
          <dl className="space-y-3 text-base">
            <div className="flex items-center gap-2">
              <span className="size-3 bg-teal" aria-hidden="true" />
              <dt className="sr-only">Availability</dt>
              <dd className="font-medium">Open to internships and collaboration</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Based in</dt>
              <dd>Corvallis, Oregon</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Studying</dt>
              <dd>Computer Science</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Currently into</dt>
              <dd>Web apps, applied AI, hackathons</dd>
            </div>
          </dl>
        </PixelWindow>
      </div>
      <div className="dither pointer-events-none absolute inset-x-0 bottom-0 h-20 rotate-180" aria-hidden="true" />
    </section>
  )
}
