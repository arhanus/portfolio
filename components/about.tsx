import { PixelWindow } from "@/components/pixel-window"
import { PixelAvatar } from "@/components/pixel-avatar"
import { SectionHeading } from "@/components/section-heading"

export function About() {
  return (
    <section className="px-4 py-20" id="about">
      <div className="mx-auto max-w-5xl">
        <SectionHeading icon="user">About me</SectionHeading>

        <div className="grid items-start gap-8 md:grid-cols-[260px_1fr]">
          <PixelWindow title="arhan.png" className="mx-auto h-auto w-full max-w-[260px]" bodyClassName="p-3">
            <PixelAvatar className="block w-full border-2 border-ink" />
          </PixelWindow>

          <PixelWindow title="about.txt" active className="h-auto" bodyClassName="space-y-5 p-6 md:p-8">
            <p className="max-w-[65ch] text-xl leading-relaxed">
              I&apos;m a Computer Science student focused on building software that solves real problems. My work spans{" "}
              <strong className="font-semibold text-rust">web applications</strong>,{" "}
              <strong className="font-semibold text-rust">algorithms and data structures</strong>, and{" "}
              <strong className="font-semibold text-rust">applied AI</strong>.
            </p>
            <p className="max-w-[65ch] leading-relaxed text-muted-foreground">
              I care about writing clean, maintainable code and shipping products that deliver clear value to their users.
              Most of my experience comes from personal projects and hackathons, where I&apos;ve built and deployed
              full-stack applications end to end.
            </p>
            <p className="max-w-[65ch] leading-relaxed text-muted-foreground">
              I&apos;m actively looking for internship and collaboration opportunities where I can contribute, learn from
              experienced engineers, and grow as a developer.
            </p>
          </PixelWindow>
        </div>
      </div>
    </section>
  )
}
