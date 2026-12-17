import { projects } from "@/src/data/projects"
import MaskWords from "../ui/MaskWords"
import Reveal from "../ui/Reveal"
import ProjectCase from "./ProjectCase"

export default function Work() {
  return (
    <section id="trabalho" className="px-6 py-24 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6 md:items-end">
          <MaskWords
            as="h2"
            text="Trabalho"
            className="col-span-12 text-head text-ink md:col-span-5"
          />
          <Reveal
            delay={0.04}
            className="col-span-12 md:col-span-6 md:col-start-7"
          >
            <p className="max-w-[46ch] text-lead text-ink">
              Jurídico, recrutamento, rotina, mercado e ferramentas de
              desenvolvimento: cinco contextos, uma mesma disciplina de
              interface.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-28">
          {projects.map((project) => (
            <ProjectCase key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
