"use client"

import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import type { Project } from "@/src/data/projects"
import { EASE_OUT } from "@/src/lib/motion"
import Reveal from "../ui/Reveal"

const ratioClass: Record<Project["ratio"], string> = {
  "16/10": "aspect-[16/10]",
  "4/5": "aspect-[4/5]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-video",
}

const layouts: Record<Project["layout"], { figure: string; content: string }> = {
  wide: {
    figure: "col-span-12",
    content: "col-span-12",
  },
  "split-right": {
    figure: "col-span-12 lg:col-span-7 lg:col-start-6 lg:row-start-1",
    content:
      "col-span-12 lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:self-end",
  },
  "split-right-tall": {
    figure: "col-span-12 lg:col-span-6 lg:col-start-7 lg:row-start-1",
    content:
      "col-span-12 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end",
  },
  "split-left": {
    figure: "col-span-12 lg:col-span-7 lg:row-start-1",
    content:
      "col-span-12 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-end",
  },
}

function Heading({ project }: { project: Project }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h3 className="font-display text-lead leading-none uppercase text-ink">
        {project.title}
      </h3>
      <span className="shrink-0 text-small text-muted">{project.status}</span>
    </div>
  )
}

function Meta({ project }: { project: Project }) {
  const hasLinks = Boolean(project.url || project.repo)

  return (
    <div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-small">
        <dt className="text-muted">Tipo</dt>
        <dd className="text-ink">{project.kind}</dd>
        {project.role && (
          <>
            <dt className="text-muted">Papel</dt>
            <dd className="text-ink">{project.role}</dd>
          </>
        )}
        {project.year && (
          <>
            <dt className="text-muted">Ano</dt>
            <dd className="text-ink">{project.year}</dd>
          </>
        )}
        <dt className="text-muted">Stack</dt>
        <dd className="text-ink">{project.tags.join(" · ")}</dd>
      </dl>

      {hasLinks && (
        <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-small">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {project.urlLabel ?? "Abrir"}
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              GitHub
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          )}
        </div>
      )}
    </div>
  )
}

export default function ProjectCase({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-4.5%", "4.5%"]
  )

  const layout = layouts[project.layout]
  const isWide = project.layout === "wide"

  const figure = (
    <motion.figure
      data-motion
      className={`relative overflow-hidden rounded-2xl bg-surface ${ratioClass[project.ratio]}`}
      initial={
        reduce ? false : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.55 }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{ duration: 0.75, ease: EASE_OUT }}
    >
      <motion.div
        data-motion
        className="absolute inset-x-0 -inset-y-[6%]"
        style={{ y }}
      >
        <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
          <Image
            src={project.screenshot}
            alt={`Captura da interface de ${project.title}`}
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover"
            style={{ objectPosition: project.focus ?? "center" }}
          />
        </div>
      </motion.div>
    </motion.figure>
  )

  const framedFigure = project.url ? (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir ${project.title}`}
      className="group block"
    >
      {figure}
    </a>
  ) : (
    <div className="block">{figure}</div>
  )

  if (isWide) {
    return (
      <article
        ref={ref}
        className="grid grid-cols-12 gap-x-6 gap-y-5"
      >
        <Reveal className="col-span-12">
          <Heading project={project} />
        </Reveal>

        <div className={layout.figure}>{framedFigure}</div>

        <div className="col-span-12 grid grid-cols-12 gap-x-6 gap-y-5">
          <Reveal delay={0.04} className="col-span-12 md:col-span-6">
            <p className="max-w-[48ch] text-body text-ink">
              {project.description}
            </p>
          </Reveal>
          <Reveal
            delay={0.08}
            className="col-span-12 md:col-span-5 md:col-start-8 md:self-end"
          >
            <Meta project={project} />
          </Reveal>
        </div>
      </article>
    )
  }

  return (
    <article ref={ref} className="grid grid-cols-12 gap-x-6 gap-y-5">
      <div className={layout.figure}>{framedFigure}</div>

      <div className={`flex flex-col gap-4 ${layout.content}`}>
        <Reveal>
          <Heading project={project} />
        </Reveal>
        <Reveal delay={0.04}>
          <p className="max-w-[44ch] text-body text-ink">
            {project.description}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <Meta project={project} />
        </Reveal>
      </div>
    </article>
  )
}
