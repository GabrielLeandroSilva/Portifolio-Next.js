"use client"

import { ArrowUpRight } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import { useState } from "react"
import { projects } from "@/src/data/projects"
import { EASE_OUT, SPRING_SOFT } from "@/src/lib/motion"
import MaskWords from "../ui/MaskWords"
import Reveal from "../ui/Reveal"

const tools = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "JavaScript",
  "PWA",
  "VS Code",
  "Node.js",
  "OpenAPI",
]

const toolData = tools.map((name) => {
  const using = projects.filter((project) => project.tags.includes(name))
  const published = using.find((project) => project.url) ?? using[0]
  return { name, count: using.length, project: published }
})

type PlateProps = {
  active: number
  mobile?: boolean
}

function Plate({ active, mobile = false }: PlateProps) {
  const reduce = useReducedMotion()
  const project = toolData[active].project
  const imageSizes = mobile ? "100vw" : "50vw"

  return (
    <div>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface">
        {/* Preload every screenshot so the wipe never waits on the network. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          {projects.map((item) => (
            <Image
              key={item.id}
              src={item.screenshot}
              alt=""
              fill
              loading="eager"
              sizes={imageSizes}
              className="object-cover"
              style={{ objectPosition: item.focus ?? "center" }}
            />
          ))}
        </div>

        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={project.id}
            data-motion
            className="absolute inset-0"
            initial={
              reduce
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 0% 100%)" }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)" }
            }
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.15 } }
                : {
                    opacity: 0,
                    transition: { duration: 0.12, delay: 0.55 },
                  }
            }
            transition={
              reduce ? { duration: 0.2 } : { duration: 0.65, ease: EASE_OUT }
            }
          >
            <Image
              src={project.screenshot}
              alt={`Captura da interface de ${project.title}`}
              fill
              loading="eager"
              sizes={imageSizes}
              className="object-cover"
              style={{ objectPosition: project.focus ?? "center" }}
            />
          </motion.div>
        </AnimatePresence>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${project.title}`}
            className="absolute inset-0 z-10"
          />
        )}
      </div>

      <div className="relative mt-3 min-h-[132px] md:min-h-[108px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.32, ease: EASE_OUT, delay: 0.16 },
            }}
            exit={{
              opacity: 0,
              y: -6,
              transition: { duration: 0.12, ease: EASE_OUT },
            }}
          >
            <div className="flex items-baseline justify-between gap-4 text-small">
              <span className="text-ink">{project.title}</span>
              <span className="shrink-0 text-muted">{project.kind}</span>
            </div>
            <p className="mt-2 max-w-[46ch] text-small text-ink">
              {project.description}
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-2 inline-flex items-center gap-1 text-small text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                Abrir {project.title}
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function Tools() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id="ferramentas" className="room-light px-6 py-24 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <MaskWords
            as="h2"
            text="Ferramentas"
            className="col-span-12 text-head text-ink md:hidden"
          />

          <div className="col-span-12 md:sticky md:top-[14vh] md:col-span-6 md:row-start-1 md:self-start">
            <div className="md:hidden">
              <Plate active={active} mobile />
            </div>
            <Reveal className="hidden md:block">
              <Plate active={active} />
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-5 md:col-start-8 md:row-start-1">
            <MaskWords
              as="h2"
              text="Ferramentas"
              className="hidden text-head text-ink md:block"
            />
            <ul className="grid grid-cols-1 md:mt-10 md:block">
              {toolData.map((tool, index) => {
                const isActive = index === active
                return (
                  <li key={tool.name}>
                    <motion.button
                      type="button"
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      onClick={() => setActive(index)}
                      aria-pressed={isActive}
                      whileTap={reduce ? undefined : { scale: 0.98 }}
                      className="relative flex min-h-[52px] w-full items-baseline justify-between gap-3 py-3 pl-4 text-left md:min-h-[56px] md:py-3.5"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tool-marker"
                          className="absolute top-1/2 left-0 -mt-[3px] h-1.5 w-1.5 bg-accent"
                          transition={SPRING_SOFT}
                        />
                      )}
                      <span
                        className={`font-display text-[1.5rem] leading-none uppercase transition-colors duration-300 ${
                          isActive ? "text-ink" : "text-muted"
                        }`}
                      >
                        {tool.name}
                      </span>
                      <span className="shrink-0 text-small text-muted">
                        {tool.count} {tool.count === 1 ? "projeto" : "projetos"}
                      </span>
                    </motion.button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
