import { IndieButton } from "@/components/indie-button"
import { PixelIcon } from "@/components/pixel-icons"
import { PixelWindow } from "@/components/pixel-window"
import { SectionHeading } from "@/components/section-heading"
import { FeaturedProject } from "@/components/featured-project"

const projects = [
  {
    file: "clipfast.ai",
    title: "ClipFast.ai",
    description:
      "An AI platform that scripts, edits and exports short-form videos automatically, with no editing experience needed.",
    image: "/clipfast.png",
    alt: "Preview of the ClipFast.ai website",
    tags: ["Next.js", "TypeScript", "Fastify", "Python", "Stripe", "REST API", "Docker"],
    demo: "https://clipfast.ai",
  },
  {
    file: "trialmatch-ai",
    title: "TrialMatch AI",
    event: "BeaverHacks",
    description:
      "Matches patients to relevant clinical trials by analyzing their medical history. Built in 24 hours.",
    image: "/trialmatchai.png",
    alt: "Preview of the TrialMatch AI app",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini API", "ClinicalTrials.gov API"],
    github: "https://github.com/arhanus/trialmatch-ai",
    demo: "https://trialmatch-ai-chi.vercel.app",
  },
  {
    file: "agentoffice",
    title: "AgentOffice",
    event: "QuackHacks",
    description:
      "A multi-agent workspace where AI agents run in sequence, each building on the last, to finish tasks end to end.",
    image: "/agentoffice.png",
    alt: "Preview of the AgentOffice workspace",
    tags: ["Next.js", "TypeScript", "Three.js", "FastAPI", "Gemini API", "OpenAI API", "Supabase", "Docker"],
    github: "https://github.com/amanshaman11/AgentOffice",
  },
]

export function Projects() {
  return (
    <section className="px-4 py-20" id="projects">
      <div className="mx-auto max-w-6xl">
        <SectionHeading icon="folder">Selected projects</SectionHeading>

        <FeaturedProject />

        <div className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <PixelWindow key={p.title} title={p.file} as="article" bodyClassName="flex flex-col p-0 md:p-0">
              <img
                src={p.image}
                alt={p.alt}
                loading="lazy"
                className="aspect-[16/10] w-full border-b-2 border-ink object-cover object-top"
              />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  {p.event && <p className="text-sm text-muted-foreground">{p.event}</p>}
                </div>
                <p className="text-muted-foreground">{p.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="border-2 border-ink bg-secondary px-2 py-0.5 text-xs font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-3">
                  {p.github && (
                    <IndieButton href={p.github} target="_blank" rel="noopener noreferrer" size="sm" variant="secondary">
                      <PixelIcon name="github" className="size-4" />
                      Code
                    </IndieButton>
                  )}
                  {p.demo && (
                    <IndieButton href={p.demo} target="_blank" rel="noopener noreferrer" size="sm">
                      <PixelIcon name="external" className="size-4" />
                      Live site
                    </IndieButton>
                  )}
                </div>
              </div>
            </PixelWindow>
          ))}
        </div>
      </div>
    </section>
  )
}
