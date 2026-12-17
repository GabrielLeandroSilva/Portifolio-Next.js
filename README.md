# Portfólio — Gabriel Leandro

Portfólio pessoal de Gabriel Leandro, desenvolvedor front-end e analista de sistemas. Reúne cinco projetos no ar, uma leitura interativa das ferramentas usadas neles, o processo de trabalho e os canais de contato.

🔗 https://portifolio-next-js-five.vercel.app/

## Conceito

A página funciona como uma sala escura: capa em carvão com tipografia grande (Imbue), projetos como peças iluminadas, uma pausa clara na seção de ferramentas e um fechamento com o nome em destaque no rodapé.

- **Capa** — apresentação, retrato, fatos e ação principal.
- **Trabalho** — cinco projetos com composições alternadas, capturas reais, tipo, stack e links.
- **Ferramentas** — ao passar o mouse, focar ou tocar em uma tecnologia, a placa troca pelo primeiro projeto publicado que a utiliza.
- **Processo** — interface, estado, banco e deploy.
- **Contato** — formulário que abre o e-mail com a mensagem pronta, além de e-mail com cópia em um clique e links diretos.

## Tecnologias

- Next.js 16 (App Router) e React 19
- TypeScript
- Tailwind CSS 4
- Motion (`motion/react`) para animações
- next-themes (tema claro/escuro)
- Headless UI (diálogo do menu mobile)
- Lucide React (ícones)
- Fontes locais: Imbue e Albert Sans

## Movimento e acessibilidade

- Entrada da capa em CSS (roda antes da hidratação); o restante usa Motion: revelações por máscara, parallax preso ao scroll, indicador ativo com `layoutId`, troca de placa por máscara, menu mobile com stagger e wordmark do rodapé subindo com o scroll.
- `MotionConfig reducedMotion="user"` e regras de `prefers-reduced-motion`: com movimento reduzido, o conteúdo aparece sem deslocamento e o rodapé fica estático.
- Animações restritas a `transform`, `opacity` e `clip-path`; nenhum estado depende de JS para existir (o fallback `<noscript>` mantém tudo visível).
- Navegação por teclado, foco visível, link "Pular para o conteúdo" e rótulos acessíveis nos controles.

## Estrutura

```text
src/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/
│  ├─ layout/
│  │  ├─ CoverNav.tsx
│  │  ├─ DockBar.tsx
│  │  └─ MobileMenu.tsx
│  ├─ providers/
│  │  ├─ motion-provider.tsx
│  │  └─ theme-provider.tsx
│  ├─ sections/
│  │  ├─ Hero.tsx
│  │  ├─ Work.tsx
│  │  ├─ ProjectCase.tsx
│  │  ├─ Tools.tsx
│  │  ├─ Process.tsx
│  │  ├─ Contact.tsx
│  │  └─ Footer.tsx
│  └─ ui/
│     ├─ ActionLink.tsx
│     ├─ MaskWords.tsx
│     ├─ Reveal.tsx
│     └─ ThemeButton.tsx
├─ data/
│  ├─ nav.ts
│  └─ projects.ts
├─ fonts/
└─ lib/
   └─ motion.ts
```

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

```bash
npm run lint    # ESLint
npm run build   # build de produção
npm run start   # servir o build
```

## Editando projetos

Os projetos ficam em `src/data/projects.ts`. Cada item aceita:

- `title`, `description`, `tags`, `url`, `repo`, `screenshot`, `focus`
- `kind` (tipo), `status`, `layout` (`wide`, `split-right`, `split-right-tall`, `split-left`) e `ratio` (`16/10`, `4/3`, `3/2`, `16/9`, `4/5`)
- `urlLabel` (texto do link principal, padrão "Abrir")
- `year` e `role` (opcionais; aparecem na ficha quando preenchidos)

As capturas ficam em `public/work/` e o retrato em `public/profile.webp`.

## Contato

- GitHub: https://github.com/GabrielLeandroSilva
- LinkedIn: https://www.linkedin.com/in/gleandro0795/
- E-mail: gleandro0795@gmail.com
- WhatsApp: https://wa.me/5515991842194
