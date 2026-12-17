export type ProjectLayout =
    | "wide"
    | "split-right"
    | "split-right-tall"
    | "split-left"

export type Project = {
    id: number
    title: string
    description: string
    tags: string[]
    url?: string
    urlLabel?: string
    repo?: string
    screenshot: string
    focus?: string
    kind: string
    status: string
    layout: ProjectLayout
    ratio: "16/10" | "4/5" | "4/3" | "3/2" | "16/9"
    /** Add once confirmed: year and role. Rendered when present. */
    year?: string
    role?: string
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Bruna Nicoli Furtado",
        description:
            "Landing page para um escritório de advocacia, com foco em clareza e contato direto.",
        tags: ["HTML", "CSS", "JavaScript"],
        url: "https://nicolifurtado.adv.br",
        screenshot: "/work/nicoli.webp",
        focus: "76% 50%",
        kind: "Landing page",
        status: "No ar",
        layout: "wide",
        ratio: "16/10",
    },
    {
        id: 2,
        title: "Resume AI",
        description:
            "Análise de currículos com IA: texto colado ou PDF, leitura estruturada e histórico.",
        tags: ["TypeScript", "React", "Next.js", "Chat"],
        url: "https://resume-ai-seven-flame.vercel.app/",
        screenshot: "/work/resumeai.webp",
        focus: "50% 50%",
        kind: "Ferramenta de IA",
        status: "No ar",
        layout: "split-right-tall",
        ratio: "4/3",
    },
    {
        id: 3,
        title: "AnotaSim",
        description:
            "PWA de tarefas com categorias, datas e funcionamento offline.",
        tags: ["TypeScript", "Next.js", "Tailwind CSS", "PWA"],
        url: "https://anota-sim.vercel.app/",
        screenshot: "/work/anotasim.webp",
        focus: "50% 30%",
        kind: "PWA de tarefas",
        status: "No ar",
        layout: "split-left",
        ratio: "3/2",
    },
    {
        id: 4,
        title: "ConsultaSim",
        description:
            "Controle de gastos do mercado em tempo real, com login e dados por conta.",
        tags: ["TypeScript", "Next.js", "Tailwind CSS", "PWA", "Prisma", "Zustand"],
        url: "https://consulta-sim.vercel.app/",
        screenshot: "/work/consultasim.webp",
        focus: "50% 50%",
        kind: "PWA financeiro",
        status: "No ar",
        layout: "split-right",
        ratio: "16/10",
    },
    {
        id: 5,
        title: "DevMock",
        description:
            "Contrato de API e mock local no VS Code: schema, dados realistas, cenários de erro e tipos TypeScript.",
        tags: ["TypeScript", "VS Code", "Node.js", "OpenAPI"],
        url: "https://marketplace.visualstudio.com/items?itemName=devmock.devmock-vscode",
        urlLabel: "Marketplace",
        repo: "https://github.com/GabrielLeandroSilva/Devmock",
        screenshot: "/work/devmock.webp",
        focus: "50% 50%",
        kind: "Extensão VS Code",
        status: "Marketplace",
        layout: "wide",
        ratio: "16/9",
    },
]

export const contact = {
    email: "gleandro0795@gmail.com",
    whatsapp: "+55 15 99184-2194",
    whatsappUrl: "https://wa.me/5515991842194",
    github: "https://github.com/GabrielLeandroSilva",
    linkedin: "https://www.linkedin.com/in/gleandro0795/",
}
