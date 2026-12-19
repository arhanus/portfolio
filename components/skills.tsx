import { PixelWindow } from "@/components/pixel-window"
import { SectionHeading } from "@/components/section-heading"

const categories = [
  {
    title: "frontend",
    skills: [
      ["Re", "React"],
      ["Nx", "Next.js"],
      ["TS", "TypeScript"],
      ["Tw", "Tailwind CSS"],
      ["</>", "HTML/CSS"],
      ["Pr", "Prisma"],
    ],
  },
  {
    title: "backend",
    skills: [
      ["No", "Node.js"],
      ["Py", "Python"],
      ["Pg", "PostgreSQL"],
      ["API", "REST APIs"],
      ["GQ", "GraphQL"],
      ["Fa", "Fastify"],
    ],
  },
  {
    title: "tools",
    skills: [
      ["Git", "Git"],
      ["Dk", "Docker"],
      ["GCP", "GCP"],
      ["Lx", "Linux"],
      ["Pm", "Postman"],
    ],
  },
]

export function Skills() {
  return (
    <section className="border-y-2 border-ink bg-secondary/60 px-4 py-20" id="skills">
      <div className="mx-auto max-w-5xl">
        <SectionHeading icon="bag">Skills &amp; technologies</SectionHeading>

        <div className="grid gap-8 md:grid-cols-3">
          {categories.map((cat) => (
            <PixelWindow key={cat.title} title={`${cat.title}/`} className="h-full">
              <ul className="grid grid-cols-3 gap-3">
                {cat.skills.map(([mono, name]) => (
                  <li key={name} className="group flex flex-col items-center gap-1.5 text-center">
                    <span
                      className="grid size-14 place-items-center border-2 border-ink bg-secondary font-pixel text-lg font-bold shadow-[3px_3px_0_0_var(--ink)] transition-[transform,background-color] duration-100 ease-[steps(2)] group-hover:-translate-y-0.5 group-hover:bg-signal"
                      aria-hidden="true"
                    >
                      {mono}
                    </span>
                    <span className="text-sm leading-tight">{name}</span>
                  </li>
                ))}
              </ul>
            </PixelWindow>
          ))}
        </div>
      </div>
    </section>
  )
}
