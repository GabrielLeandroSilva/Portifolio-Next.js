"use client"

import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import ActionLink from "../ui/ActionLink"
import CoverNav from "../layout/CoverNav"

const facts = [
  { label: "Função", value: "Front-end e sistemas" },
  { label: "No ar", value: "5 projetos" },
  { label: "Base", value: "Brasil" },
]

function delay(ms: number) {
  return { "--enter-delay": `${ms}ms` } as React.CSSProperties
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const titleY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["0%", "-28%"]
  )
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    reduce ? [1, 1] : [1, 0.2]
  )
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["0%", "12%"]
  )

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Apresentação"
      className="cover flex min-h-svh flex-col overflow-hidden px-6"
    >
      <CoverNav />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col">
        <motion.div data-motion style={{ y: titleY, opacity: titleOpacity }}>
          <h1 className="mt-[5vh] font-display text-display uppercase">
            <span className="enter-mask" style={delay(40)}>
              <span>Gabriel</span>
            </span>{" "}
            <span className="enter-mask" style={delay(120)}>
              <span>Leandro</span>
            </span>
          </h1>
        </motion.div>

        <div className="grid flex-1 grid-cols-12 content-center items-center gap-x-6 gap-y-8 py-8 md:py-10">
          <div className="col-span-12 max-w-[600px] md:col-span-7">
            <p
              className="enter-up font-display text-lead uppercase"
              style={delay(300)}
            >
              Desenvolvedor front-end e analista de sistemas.
            </p>
            <p
              className="enter-up mt-5 max-w-[52ch] text-body"
              style={delay(380)}
            >
              Construo interfaces que vão ao ar e continuam funcionando. Do
              primeiro componente à conta do usuário.
            </p>
            <p
              className="enter-up mt-3 max-w-[52ch] text-body"
              style={delay(460)}
            >
              Trabalho entre o desenho da tela e a regra do sistema:
              componente, estado, banco, deploy.
            </p>
          </div>

          <motion.div
            data-motion
            style={{ y: portraitY }}
            className="col-span-12 ml-auto w-[128px] shrink-0 md:col-span-3 md:col-start-10 md:ml-0 md:w-full md:max-w-[256px]"
          >
            <div
              className="enter-frame aspect-square w-full overflow-hidden rounded-2xl"
              style={delay(300)}
            >
              <Image
                src="/profile.webp"
                alt="Retrato de Gabriel Leandro"
                width={400}
                height={400}
                priority
                sizes="(min-width: 768px) 256px, 128px"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between">
          <dl className="grid grid-cols-3 gap-6 text-small md:flex md:gap-10">
            {facts.map((fact, index) => (
              <div
                key={fact.label}
                className="enter-up"
                style={delay(520 + index * 50)}
              >
                <dt className="text-muted">{fact.label}</dt>
                <dd className="text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="enter-up w-full md:w-auto" style={delay(620)}>
            <ActionLink
              href="#trabalho"
              className="inline-flex h-12 w-full bg-accent px-7 text-accent-ink hover:opacity-90 md:w-auto"
            >
              Ver os projetos
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
