import MaskWords from "../ui/MaskWords"
import Reveal from "../ui/Reveal"

const steps = [
  {
    name: "Interface",
    text: "O desenho da tela vira componente: hierarquia, tipografia e comportamento em cada largura.",
  },
  {
    name: "Estado",
    text: "O que a tela mostra e o que ela guarda: formulários, listas, filtros e o retorno de cada ação.",
  },
  {
    name: "Banco",
    text: "A regra do sistema encontra os dados: contas, histórico e permissões persistidos.",
  },
  {
    name: "Deploy",
    text: "O projeto vai ao ar e continua funcionando: build, domínio e a manutenção que vem depois.",
  },
]

export default function Process() {
  return (
    <section id="processo" className="cover px-6 py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <MaskWords as="h2" text="Processo" className="text-head text-ink" />
            <Reveal delay={0.04}>
              <p className="mt-6 max-w-[30ch] text-lead text-ink">
                Do desenho da tela à regra do sistema: o caminho entre a
                primeira tela e o projeto no ar.
              </p>
            </Reveal>
          </div>

          <ol className="col-span-12 flex list-none flex-col gap-8 md:col-span-6 md:col-start-7 md:gap-10">
            {steps.map((step, index) => (
              <li key={step.name}>
                <Reveal
                  delay={index * 0.04}
                  y={18}
                  className="grid grid-cols-1 gap-x-6 gap-y-2 lg:grid-cols-[180px_1fr] lg:items-baseline"
                >
                  <h3 className="font-display text-head leading-none uppercase text-ink">
                    {step.name}
                  </h3>
                  <p className="max-w-[46ch] text-body text-ink">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
