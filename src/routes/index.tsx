import { createFileRoute } from "@tanstack/react-router";
import {
  Armchair,
  ArrowRight,
  BellRing,
  CalendarCheck,
  CalendarClock,
  ClipboardList,
  GraduationCap,
  Headset,
  LayoutDashboard,
  MessageCircle,
  MessageCircleOff,
  MessageCircleQuestion,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserX,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import logoAsset from "@/assets/ozavo-logo.png.asset.json";
import { DiagnosticForm } from "@/components/landing/diagnostic-form";
import { Reveal } from "@/components/landing/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "O Ozavo atende e vai atrás das famílias interessadas no WhatsApp e no telefone, agenda as visitas e entrega o histórico para a sua equipe fechar.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ozavo | Matrículas e rematrículas 2027 para escolas particulares" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Ozavo | Matrículas e rematrículas 2027" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CTA = "Quero o diagnóstico do meu funil de matrículas";

const NAV = [
  { href: "#solucao", label: "Solução" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#na-pratica", label: "Na prática" },
  { href: "#perguntas", label: "Perguntas frequentes" },
];

type Item = { icon: LucideIcon; title: string; text: string; motion: string };

const DORES: Item[] = [
  {
    icon: MessageCircleOff,
    title: "Família sem resposta",
    text: "A família chama à noite ou no fim de semana e, quando a resposta chega, pode já ter visitado outra escola.",
    motion: "icon-swing",
  },
  {
    icon: UserX,
    title: "Interessado que sumiu",
    text: "Pediu informação, não visitou, não fechou, e ninguém voltou a procurar.",
    motion: "icon-float",
  },
  {
    icon: Armchair,
    title: "Vaga ociosa",
    text: "Uma vaga não preenchida pode representar R$ 10.800 em receita anual, considerando 12 mensalidades de R$ 900.",
    motion: "icon-beat",
  },
  {
    icon: CalendarClock,
    title: "Rematrícula pendente",
    text: "A objeção da família só aparece no último dia do prazo, quando fica mais difícil reverter.",
    motion: "icon-swing",
  },
];

const SOLUCAO: Item[] = [
  {
    icon: Headset,
    title: "Atende",
    text: "responde no WhatsApp e no telefone, inclusive fora do expediente, só com as informações que a escola aprovou, e entende o interesse de cada família.",
    motion: "icon-float",
  },
  {
    icon: RotateCcw,
    title: "Recupera",
    text: "volta a falar com as famílias que já demonstraram interesse e não responderam, não visitaram ou não concluíram a matrícula.",
    motion: "icon-spin",
  },
  {
    icon: CalendarCheck,
    title: "Agenda",
    text: "marca, confirma e lembra as visitas, reagenda as faltas e acompanha a família depois da visita.",
    motion: "icon-beat",
  },
  {
    icon: ShieldCheck,
    title: "Retém",
    text: "fala com os responsáveis na rematrícula, registra as objeções e leva os casos sensíveis para a sua equipe.",
    motion: "icon-float",
  },
];

const BENEFICIOS: Item[] = [
  {
    icon: UsersRound,
    title: "Cada interessado acompanhado",
    text: "as famílias recebem resposta e acompanhamento, inclusive fora do expediente.",
    motion: "icon-float",
  },
  {
    icon: BellRing,
    title: "Visitas confirmadas",
    text: "confirmação, lembrete e reagendamento automáticos.",
    motion: "icon-swing",
  },
  {
    icon: CalendarClock,
    title: "Rematrícula com antecedência",
    text: "as objeções aparecem antes do prazo, e não só no último dia.",
    motion: "icon-beat",
  },
  {
    icon: LayoutDashboard,
    title: "Funil à vista",
    text: "conversas, visitas e matrículas em um só painel.",
    motion: "icon-float",
  },
];

const PASSOS: { icon: LucideIcon; text: string }[] = [
  { icon: MessageCircleQuestion, text: "Uma família pede informações, mas não volta." },
  {
    icon: RotateCcw,
    text: "O Ozavo retoma o contato, entende a objeção e oferece uma visita.",
  },
  {
    icon: CalendarCheck,
    text: "A visita é confirmada, e o Ozavo acompanha a família até o dia.",
  },
  { icon: ClipboardList, text: "A sua equipe recebe o histórico e conduz o fechamento." },
  {
    icon: GraduationCap,
    text: "A escola registra a matrícula e acompanha tudo no painel.",
  },
];

const FAQ = [
  {
    q: "Já tenho WhatsApp e sistema de gestão. O que o Ozavo acrescenta?",
    a: "O Ozavo complementa as ferramentas que a escola já utiliza, ajudando a responder e acompanhar interessados, recuperar contatos, organizar visitas e manter o histórico das interações. Tudo isso sem substituir o sistema de gestão ou a equipe.",
  },
  {
    q: "Substitui a minha secretaria?",
    a: "Não. O Ozavo cuida do atendimento e do acompanhamento, e a sua equipe conduz o fechamento.",
  },
  {
    q: "Substitui o sistema de gestão da escola?",
    a: "Não. Ele atua antes da matrícula e não muda o sistema que a escola já usa.",
  },
  {
    q: "O que ele responde para as famílias?",
    a: "Só as informações que a sua escola aprovar. O que foge do padrão vai para a sua equipe.",
  },
];

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-page-grid">
      <Header />
      <main>
        <Hero />
        <Dores />
        <Solucao />
        <Beneficios />
        <NaPratica />
        <Perguntas />
        <Formulario />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- shared pieces ---------- */

function IconTile({
  icon: Icon,
  motion,
  size = "md",
}: {
  icon: LucideIcon;
  motion?: string;
  size?: "md" | "lg";
}) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110",
        size === "lg" ? "size-16" : "size-13",
      )}
    >
      <Icon className={cn(size === "lg" ? "size-8" : "size-6", motion)} aria-hidden />
    </span>
  );
}

function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <div className="mb-4 flex items-center justify-center gap-3" aria-hidden>
        <span className="h-0.5 w-10 origin-left rounded-full bg-primary" />
        <span className="dot-slide size-2 rounded-full bg-primary" />
      </div>
      <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight text-gradient-brand sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {children}
        </p>
      ) : null}
    </Reveal>
  );
}

function CtaLink({ variant = "brand", className }: { variant?: "brand" | "light"; className?: string }) {
  return (
    <a
      href="#diagnostico"
      className={cn(
        "group inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-center text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-3",
        variant === "light"
          ? "bg-card text-brand-blue shadow-panel hover:shadow-glow focus-visible:ring-primary-foreground/60"
          : "bg-gradient-brand text-primary-foreground shadow-glow hover:brightness-110 focus-visible:ring-ring/40",
        className,
      )}
    >
      <span>{CTA}</span>
      <ArrowRight
        className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden
      />
    </a>
  );
}

function Wave({ bars = 9, className }: { bars?: number; className?: string }) {
  return (
    <span className={cn("flex h-8 items-center gap-1", className)} aria-hidden>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="wave-bar h-full w-1 rounded-full bg-current"
          style={{ animationDelay: `${(i % 5) * 0.14}s` }}
        />
      ))}
    </span>
  );
}

/* ---------- sections ---------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 md:px-5 md:pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card/85 px-4 py-2.5 shadow-card backdrop-blur-md md:px-6">
        <a href="#topo" className="flex shrink-0 items-center" aria-label="Ozavo">
          <img
            src={logoAsset.url}
            alt="Ozavo"
            width={196}
            height={110}
            className="h-12 w-auto"
            fetchPriority="high"
          />
        </a>
        <nav
          aria-label="Seções"
          className="hidden items-center gap-1 rounded-full border border-border/70 bg-background/70 p-1 lg:flex"
        >
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-gradient-soft hover:text-brand-deep"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#diagnostico"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-gradient-brand px-5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          Quero meu diagnóstico
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="topo" className="scroll-mt-28 px-3 pt-6 md:px-8 md:pt-10">
      <div className="mx-auto max-w-7xl drop-shadow-[0_30px_40px_color-mix(in_oklab,var(--brand-deep)_30%,transparent)]">
        <div className="notch relative isolate overflow-hidden rounded-3xl bg-gradient-hero px-6 py-12 text-primary-foreground sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <span
            className="drift absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-primary-foreground/15 blur-3xl"
            aria-hidden
          />
          <span
            className="drift absolute -bottom-32 right-10 -z-10 size-96 rounded-full bg-brand-blue/50 blur-3xl [animation-delay:-5s]"
            aria-hidden
          />

          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <Reveal>
                <p className="inline-flex max-w-full items-start gap-2.5 rounded-2xl border border-primary-foreground/30 bg-primary-foreground/15 px-4 py-2 text-xs font-medium leading-relaxed backdrop-blur-sm sm:text-sm">
                  <Sparkles className="icon-beat mt-0.5 size-4 shrink-0 text-brand-ice" aria-hidden />
                  <span>
                    Matrículas e rematrículas 2027 · Para diretores e mantenedores de escolas
                    particulares
                  </span>
                </p>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="mt-6 text-balance text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[3.2rem]">
                  Diretor de escola, cada família sem retorno pode ser uma{" "}
                  <span className="text-brand-ice">matrícula de 2027</span> indo para outra
                  escola.
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/90 sm:text-lg lg:text-xl">
                  O Ozavo atende e vai atrás das famílias interessadas no WhatsApp e no telefone,
                  agenda as visitas e entrega o histórico para a sua equipe fechar.
                </p>
              </Reveal>
              <Reveal delay={360}>
                <CtaLink variant="light" className="mt-9" />
              </Reveal>
            </div>

            <Reveal variant="right" delay={300} className="min-w-0">
              <HeroPanel />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroPanel() {
  return (
    <div className="relative mx-auto max-w-md" aria-hidden>
      <div className="rounded-3xl border border-primary-foreground/35 bg-primary-foreground/15 p-5 backdrop-blur-md sm:p-6">
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-primary-foreground/15 px-4 py-3">
          <span className="relative flex size-11 shrink-0 items-center justify-center rounded-xl bg-card text-brand-blue">
            <span className="pulse-ring absolute inset-0 rounded-xl bg-primary-foreground/50" />
            <MessageCircle className="relative size-5" />
          </span>
          <Wave className="text-brand-ice" bars={13} />
          <span className="relative flex size-11 shrink-0 items-center justify-center rounded-xl bg-card text-brand-blue">
            <span className="pulse-ring absolute inset-0 rounded-xl bg-primary-foreground/50 [animation-delay:-1.1s]" />
            <Phone className="icon-swing relative size-5" />
          </span>
        </div>

        <ul className="mt-4 grid gap-3">
          {SOLUCAO.map((s, i) => (
            <li
              key={s.title}
              className="icon-float flex items-center gap-4 rounded-2xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-3"
              style={{ animationDelay: `${i * -0.8}s` }}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-card text-brand-blue shadow-card">
                <s.icon className="size-5" />
              </span>
              <span className="text-lg font-semibold">{s.title}</span>
              <span className="ml-auto h-1.5 w-16 overflow-hidden rounded-full bg-primary-foreground/25">
                <span
                  className="block h-full origin-left rounded-full bg-brand-ice [animation:oz-line_2.6s_ease-in-out_infinite_alternate]"
                  style={{ animationDelay: `${i * 0.35}s` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Dores() {
  return (
    <section id="dores" className="scroll-mt-28 px-4 py-20 md:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Onde a sua escola está perdendo matrículas" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {DORES.map((d, i) => (
            <Reveal key={d.title} delay={i * 110} className="h-full">
              <article className="notch-sm group relative h-full overflow-hidden rounded-2xl border border-border/80 bg-card/80 p-6 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:bg-card">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-brand transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <IconTile icon={d.icon} motion={d.motion} />
                  <span className="text-3xl font-bold text-primary/30 transition-colors duration-300 group-hover:text-primary/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-snug text-foreground">
                  {d.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solucao() {
  return (
    <section id="solucao" className="scroll-mt-28 px-3 md:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-primary/20 bg-card/60 shadow-card backdrop-blur-sm">
        <div className="absolute inset-0 -z-10 bg-gradient-soft" aria-hidden />
        <span
          className="drift absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-primary/20 blur-3xl"
          aria-hidden
        />
        <div className="grid gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-14 lg:py-20">
          <Reveal variant="left" className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            <div className="mb-4 flex items-center gap-3" aria-hidden>
              <span className="h-0.5 w-10 rounded-full bg-primary" />
              <span className="dot-slide size-2 rounded-full bg-primary" />
            </div>
            <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight text-gradient-brand sm:text-4xl lg:text-5xl">
              O Ozavo não espera a família chamar. Ele vai atrás.
            </h2>
            <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              O Ozavo atua entre o primeiro interesse da família e a matrícula ou a rematrícula.
              Ele não substitui o seu sistema de gestão nem a sua equipe: trabalha para que menos
              famílias fiquem pelo caminho.
            </p>
            <CtaLink className="mt-9" />
          </Reveal>

          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            {SOLUCAO.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} variant="zoom" className="h-full">
                <article className="group h-full rounded-2xl border border-border/70 bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                  <IconTile icon={s.icon} motion={s.motion} />
                  <h3 className="mt-5 text-xl font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Beneficios() {
  return (
    <section id="beneficios" className="scroll-mt-28 px-4 py-20 md:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="O que muda na sua campanha de matrícula" />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {BENEFICIOS.map((b, i) => (
            <Reveal key={b.title} delay={i * 110} variant={i % 2 === 0 ? "left" : "right"}>
              <article className="group grid h-full grid-cols-[auto_minmax(0,1fr)] items-start gap-5 rounded-2xl border border-border/80 bg-card/80 p-6 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card sm:p-7">
                <IconTile icon={b.icon} motion={b.motion} size="lg" />
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-snug text-foreground sm:text-xl">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {b.text}
                  </p>
                  <span className="mt-5 block h-1 w-16 origin-left rounded-full bg-gradient-brand transition-all duration-500 group-hover:w-28" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NaPratica() {
  return (
    <section id="na-pratica" className="scroll-mt-28 px-3 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="px-1">
          <SectionHeading title="Como funciona com uma família real" />
        </div>

        <ol className="relative mt-14 grid gap-6 lg:grid-cols-5 lg:gap-4">
          <span
            className="absolute left-7 top-4 bottom-4 w-0.5 bg-gradient-brand opacity-30 lg:left-[10%] lg:right-[10%] lg:top-7 lg:bottom-auto lg:h-0.5 lg:w-auto"
            aria-hidden
          />
          {PASSOS.map((p, i) => (
            <li key={p.text} className="relative">
              <Reveal delay={i * 140} className="h-full">
                <div className="group grid h-full grid-cols-[auto_minmax(0,1fr)] gap-4 lg:grid-cols-1 lg:justify-items-center lg:text-center">
                  <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-primary-foreground shadow-glow">
                    <span
                      className="pulse-ring absolute inset-0 rounded-full bg-primary/40"
                      style={{ animationDelay: `${i * 0.4}s` }}
                      aria-hidden
                    />
                    <p.icon className="relative size-6" aria-hidden />
                  </span>
                  <div className="h-full min-w-0 rounded-2xl border border-border/80 bg-card/80 p-5 shadow-card backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:bg-card">
                    <span className="text-2xl font-bold text-primary/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-foreground sm:text-base">
                      {p.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal variant="zoom" className="mt-14">
          <div className="notch relative isolate overflow-hidden rounded-3xl bg-gradient-hero px-6 py-10 text-primary-foreground shadow-panel sm:px-10 lg:px-14 lg:py-14">
            <span
              className="drift absolute -right-16 -top-24 -z-10 size-72 rounded-full bg-primary-foreground/15 blur-3xl"
              aria-hidden
            />
            <div className="grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8">
              <span className="flex size-16 items-center justify-center rounded-2xl border border-primary-foreground/30 bg-primary-foreground/15 backdrop-blur-sm">
                <Wave className="text-brand-ice" bars={5} />
              </span>
              <p className="text-balance text-xl font-semibold leading-snug sm:text-2xl lg:text-3xl">
                O diagnóstico mostra em qual etapa a sua escola perde famílias hoje, do primeiro
                contato à rematrícula.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Perguntas() {
  return (
    <section id="perguntas" className="scroll-mt-28 px-4 py-20 md:px-8 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Perguntas frequentes" />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="grid gap-4">
            {FAQ.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`faq-${i}`}
                className="rounded-2xl border border-border/80 bg-card/85 px-5 shadow-card backdrop-blur-sm transition-colors data-[state=open]:border-primary/50 data-[state=open]:bg-card sm:px-7"
              >
                <AccordionTrigger className="gap-4 py-5 text-base font-semibold text-foreground hover:text-brand-deep hover:no-underline sm:text-lg [&>svg]:size-5 [&>svg]:text-primary">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

function Formulario() {
  return (
    <section id="diagnostico" className="scroll-mt-28 px-3 pb-20 md:px-8 lg:pb-28">
      <div className="mx-auto max-w-7xl drop-shadow-[0_30px_40px_color-mix(in_oklab,var(--brand-deep)_30%,transparent)]">
        <div className="notch relative isolate overflow-hidden rounded-3xl bg-gradient-hero px-6 py-12 text-primary-foreground sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <span
            className="drift absolute -left-24 -bottom-24 -z-10 size-80 rounded-full bg-primary-foreground/15 blur-3xl"
            aria-hidden
          />
          <span
            className="drift absolute -top-32 right-0 -z-10 size-96 rounded-full bg-brand-blue/50 blur-3xl [animation-delay:-6s]"
            aria-hidden
          />
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <Reveal variant="left" className="min-w-0">
              <p className="inline-flex max-w-full items-start gap-2.5 rounded-2xl border border-primary-foreground/30 bg-primary-foreground/15 px-4 py-2.5 text-sm font-medium leading-relaxed backdrop-blur-sm">
                <Sparkles className="icon-beat mt-0.5 size-4 shrink-0 text-brand-ice" aria-hidden />
                <span>
                  Estamos selecionando escolas para a fase piloto do Ozavo. O diagnóstico é o
                  primeiro passo.
                </span>
              </p>
              <h2 className="mt-6 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Peça o diagnóstico do funil de matrículas da sua escola
              </h2>
              <Wave className="mt-8 h-10 text-brand-ice/80" bars={21} />
            </Reveal>
            <Reveal variant="right" delay={150} className="min-w-0 text-foreground">
              <DiagnosticForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-surface-dark px-4 py-12 text-surface-dark-foreground md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl border border-surface-dark-foreground/10 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-8">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
          <span className="flex shrink-0 items-center rounded-2xl bg-card px-3 py-2">
            <img
              src={logoAsset.url}
              alt="Ozavo"
              width={196}
              height={110}
              loading="lazy"
              className="h-12 w-auto"
            />
          </span>
          <p className="min-w-0 text-sm leading-relaxed text-surface-dark-foreground/70">
            Ozavo é um produto da{" "}
            <a
              href="https://aideepsolutions.com/pt"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-surface-dark-foreground underline-offset-4 hover:underline"
            >
              AI Deep Solutions
            </a>
            .
          </p>
        </div>
        <p className="flex items-center gap-2 text-xs text-surface-dark-foreground/60">
          <span className="size-2 rounded-full bg-primary" aria-hidden />© 2026 AI Deep Solutions
        </p>
      </div>
    </footer>
  );
}
