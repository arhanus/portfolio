import { PixelWindow } from "@/components/pixel-window"
import { SectionHeading } from "@/components/section-heading"

// Dates and roles come from the resume (newest first).
const entries: { file: string; title: string; kind: string; date?: string; role?: string; blurb: string }[] = [
  {
    file: "dubhacks-2026",
    title: "GuardianCare",
    kind: "DubHacks hackathon",
    date: "Oct 2026",
    role: "Mobile app and ESP32 firmware",
    blurb: "A smart wristband and nurse app that streams vitals and raises alerts in real time.",
  },
  {
    file: "quackhacks",
    title: "AgentOffice",
    kind: "QuackHacks hackathon",
    date: "May 2026",
    role: "Led development",
    blurb: "A multi-agent workspace where AI agents run in sequence, each building on the last.",
  },
  {
    file: "beaverhacks",
    title: "TrialMatch AI",
    kind: "BeaverHacks hackathon",
    date: "May 2026",
    role: "Led frontend development",
    blurb: "Matches patients to relevant clinical trials from their medical history. Built in 24 hours.",
  },
  {
    file: "clipfast.ai",
    title: "ClipFast.ai",
    kind: "Product",
    date: "Aug 2024 - Feb 2025",
    role: "Software developer and founder",
    blurb: "An AI platform for scripting, editing and exporting short-form video without editing experience.",
  },
  {
    file: "icredible",
    title: "iCredible Technology",
    kind: "Internship",
    date: "Jun 2024 - Aug 2024",
    role: "Software engineer intern",
    blurb: "Worked on blockchain infrastructure for secure digital asset transactions with TypeScript, Node.js, Ethereum and Solidity.",
  },
]

export function Experience() {
  return (
    <section className="px-4 py-20" id="experience">
      <div className="mx-auto max-w-5xl">
        <SectionHeading icon="flag">Experience &amp; hackathons</SectionHeading>

        <ol className="relative ml-3 space-y-8 border-l-2 border-dashed border-ink pl-8 md:ml-5 md:pl-10">
          {entries.map((e, i) => (
            <li key={e.title} className="relative">
              <span
                className={`absolute -left-[2.6rem] top-4 size-4 border-2 border-ink md:-left-[3.1rem] ${i === 0 ? "bg-signal" : "bg-tan"}`}
                aria-hidden="true"
              />
              <PixelWindow title={e.file} active={i === 0} className="h-auto" bodyClassName="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-bold">{e.title}</h3>
                  {e.date && <p className="font-pixel text-base text-rust">{e.date}</p>}
                </div>
                <p className="mb-2 text-sm text-muted-foreground">
                  {e.kind}
                  {e.role ? `, ${e.role}` : ""}
                </p>
                <p className="max-w-[65ch]">{e.blurb}</p>
              </PixelWindow>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
