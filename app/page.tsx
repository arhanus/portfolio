import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { Nav } from "@/components/nav"
import { Experience } from "@/components/experience"

export default function Home() {
  return (
    <>
    <Nav />
    <main id="main" className="min-h-screen">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </main>
    </>
  )
}
