import Link from "next/link";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Zap,
} from "lucide-react";
import { ApexiaLogo } from "@/components/apexia-logo";
import { TelemetryPreview } from "@/components/landing/telemetry-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PlanItem {
  id: "FREE" | "PRO" | "ELITE";
  name: string;
  price: string;
  period: string;
  tagline: string;
  highlighted?: boolean;
  cta: string;
  features: string[];
}

const PLANS: PlanItem[] = [
  {
    id: "FREE",
    name: "Free",
    price: "R$ 0",
    period: "para sempre",
    tagline:
      "Estrutura essencial para registrar treinos, acompanhar macros e iniciar sua rotina com clareza.",
    cta: "Começar Gratuitamente",
    features: [
      "Registro completo de treinos e cargas",
      "Cálculo base de calorias e macronutrientes",
      "Acompanhamento semanal de peso e medidas",
      "Histórico de evolução dos últimos 30 dias",
      "Acesso web otimizado em modo escuro nativo",
    ],
  },
  {
    id: "PRO",
    name: "Pro",
    price: "R$ 29,90",
    period: "/mês",
    tagline:
      "Para quem busca progressão consistente com periodização adaptativa e recalibração nutricional.",
    highlighted: true,
    cta: "Começar com Pro",
    features: [
      "Tudo do plano Free sem limite de histórico",
      "Progressão automática de carga e volume semanal",
      "Ajuste dinâmico de calorias conforme gasto diário",
      "Índice de prontidão com alertas de fadiga",
      "Relatórios mensais de força e composição corporal",
    ],
  },
  {
    id: "ELITE",
    name: "Elite",
    price: "R$ 49,90",
    period: "/mês",
    tagline:
      "Máxima precisão analítica para atletas e praticantes avançados em ciclos de alta exigência.",
    cta: "Escolher Elite",
    features: [
      "Tudo do plano Pro incluso",
      "IA analítica para ciclos de hipertrofia, cutting e endurance",
      "Correlação profunda entre sono, estresse e rendimento",
      "Simulador de projeção corporal e deload preditivo",
      "Suporte prioritário e acesso antecipado a módulos",
    ],
  },
];

const PILLARS = [
  {
    number: "01",
    title: "Treino orientado por carga real",
    description:
      "Esqueça planilhas estáticas. A APEXIA monitora tonelagem, RPE e tendência de fadiga para indicar exatamente quando progredir carga ou reduzir volume.",
    metricLabel: "Precisão de progressão",
    metricValue: "+18% ganho de volume útil",
    icon: TrendingUp,
  },
  {
    number: "02",
    title: "Nutrição e metabolismo dinâmico",
    description:
      "Calorias e macronutrientes ajustados ao seu gasto real entre dias de treino intenso e dias de recuperação, eliminando estagnações silenciosas.",
    metricLabel: "Recalibração semanal",
    metricValue: "Proteína, carboidrato e déficit exatos",
    icon: SlidersHorizontal,
  },
  {
    number: "03",
    title: "Recuperação antes do overtraining",
    description:
      "Sinais claros em verde, âmbar e vermelho cruzam qualidade do sono, dores articulares e queda de desempenho para proteger sua consistência.",
    metricLabel: "Sinalização biométrica",
    metricValue: "Alertas preventivos em tempo real",
    icon: ShieldCheck,
  },
];

const WORKFLOW_STEPS = [
  {
    step: "Etapa 01",
    title: "Diagnóstico no onboarding",
    detail:
      "Mapeamos seu objetivo físico, histórico de treino, rotina semanal e perfil metabólico em menos de 3 minutos.",
  },
  {
    step: "Etapa 02",
    title: "Execução unificada no dia a dia",
    detail:
      "Cada sessão registrada atualiza imediatamente seu volume muscular, gasto energético e necessidade nutricional do dia.",
  },
  {
    step: "Etapa 03",
    title: "Recalibração inteligente",
    detail:
      "A cada semana a plataforma analisa aderência, peso e prontidão para ajustar cargas e macros sem achismo.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#262C3A]/80 bg-[#0B0D10]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="APEXIA — Página inicial"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-md"
          >
            <ApexiaLogo size="md" />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-8 text-sm text-[#9CA3AF] md:flex"
          >
            <a
              href="#metodologia"
              className="transition-colors hover:text-[#F3F4F6]"
            >
              Metodologia
            </a>
            <a
              href="#como-funciona"
              className="transition-colors hover:text-[#F3F4F6]"
            >
              Como funciona
            </a>
            <a
              href="#planos"
              className="transition-colors hover:text-[#F3F4F6]"
            >
              Planos
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Button asChild variant="ghost" size="sm" id="nav-login-btn">
              <Link href="/login">Entrar</Link>
            </Button>
            <Button asChild size="sm" id="nav-cta-btn">
              <Link href="/login">Começar Gratuitamente</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="border-b border-[#262C3A]/70">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="lg:col-span-6">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981]">
                Saúde · Treino · Nutrição · Performance
              </p>

              <h1 className="font-display mt-4 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F3F4F6] sm:text-5xl lg:text-[3.35rem]">
                Inteligência aplicada à sua evolução física.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
                A APEXIA conecta periodização de treino, cálculo metabólico e
                leitura de recuperação em um sistema analítico único — para você
                evoluir com precisão, sem planilhas soltas nem achismo.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg" id="hero-cta-primary">
                  <Link href="/login">
                    Começar Gratuitamente
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  id="hero-cta-plans"
                >
                  <a href="#planos">Explorar planos</a>
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#262C3A] pt-6">
                <div>
                  <p className="metric-value text-xl font-bold text-[#F3F4F6] sm:text-2xl">
                    3 em 1
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#9CA3AF]">
                    Treino, nutrição e recuperação integrados
                  </p>
                </div>
                <div>
                  <p className="metric-value text-xl font-bold text-[#F3F4F6] sm:text-2xl">
                    R$ 0
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#9CA3AF]">
                    Comece grátis sem cartão de crédito
                  </p>
                </div>
                <div>
                  <p className="metric-value text-xl font-bold text-[#10B981] sm:text-2xl">
                    100%
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#9CA3AF]">
                    Decisões baseadas nos seus dados reais
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <TelemetryPreview />
            </div>
          </div>
        </section>

        {/* Pillars Section */}
        <section id="metodologia" className="border-b border-[#262C3A]/70">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981]">
                Arquitetura de Performance
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-[#F3F4F6] sm:text-4xl">
                Cada variável do seu corpo conversando no mesmo sistema.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
                Treinar pesado sem ajustar alimentação ou sono gera platô e
                lesão. A APEXIA trata sua evolução como um sistema integrado de
                engenharia fisiológica.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.number}
                    className="surface-elevated flex flex-col justify-between rounded-xl p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="metric-value text-xs font-semibold tracking-[0.14em] text-[#9CA3AF]">
                          {pillar.number}
                        </span>
                        <Icon className="h-4 w-4 text-[#10B981]" />
                      </div>
                      <h3 className="font-display mt-5 text-xl font-semibold tracking-tight text-[#F3F4F6]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#262C3A] pt-4">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#9CA3AF]">
                        {pillar.metricLabel}
                      </p>
                      <p className="metric-value mt-1 text-sm font-semibold text-[#F3F4F6]">
                        {pillar.metricValue}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="como-funciona" className="border-b border-[#262C3A]/70">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981]">
                  Fluxo Contínuo
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-[#F3F4F6] sm:text-4xl">
                  Do diagnóstico inicial à evolução previsível.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#9CA3AF]">
                Interface enxuta e rápida para registrar em segundos durante o
                treino e tomar decisões melhores ao longo do mês.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-[#262C3A] bg-[#151921]/70 p-6"
                >
                  <span className="metric-value text-xs font-semibold uppercase tracking-[0.16em] text-[#10B981]">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-semibold text-[#F3F4F6]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="planos" className="border-b border-[#262C3A]/70">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981]">
                Planos Transparentes
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-[#F3F4F6] sm:text-4xl">
                Comece gratuitamente e escale sua performance.
              </h2>
              <p className="mt-4 text-base text-[#9CA3AF]">
                Sem fidelidade oculta. Faça upgrade ou cancele quando quiser
                diretamente pelo painel.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PLANS.map((plan) => (
                <article
                  key={plan.id}
                  id={`plan-card-${plan.id.toLowerCase()}`}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#151921] p-7 transition-colors ${
                    plan.highlighted
                      ? "border-[#262C3A] shadow-[0_20px_48px_-24px_rgba(0,0,0,0.9)]"
                      : "border-[#262C3A]"
                  }`}
                >
                  {plan.highlighted ? (
                    <div
                      className="absolute inset-x-0 top-0 h-[3px] bg-[#10B981]"
                      aria-hidden="true"
                    />
                  ) : null}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#F3F4F6]">
                        {plan.name}
                      </h3>
                      {plan.highlighted ? (
                        <Badge variant="emerald">Mais escolhido</Badge>
                      ) : plan.id === "ELITE" ? (
                        <Badge variant="outline">Alta performance</Badge>
                      ) : null}
                    </div>

                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="metric-value text-4xl font-bold tracking-tight text-[#F3F4F6]">
                        {plan.price}
                      </span>
                      <span className="text-sm text-[#9CA3AF]">
                        {plan.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
                      {plan.tagline}
                    </p>

                    <ul className="mt-7 space-y-3 border-t border-[#262C3A] pt-6 text-sm">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-[#F3F4F6]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <Button
                      asChild
                      size="lg"
                      variant={plan.highlighted ? "default" : "secondary"}
                      className="w-full"
                      id={`plan-cta-${plan.id.toLowerCase()}`}
                    >
                      <Link href={`/login?plan=${plan.id}`}>
                        {plan.cta}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final Conversion CTA */}
        <section>
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="surface-elevated flex flex-col items-start justify-between gap-8 rounded-2xl p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#10B981]">
                  <Zap className="h-3.5 w-3.5" />
                  Comece hoje em menos de 2 minutos
                </div>
                <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
                  Transforme consistência em evolução física mensurável.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                  Crie sua conta gratuitamente com Google ou código sem senha
                  por e-mail e desbloqueie seu painel de performance.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" id="footer-cta-primary">
                  <Link href="/login">
                    Começar Gratuitamente
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#262C3A] bg-[#0B0D10]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <ApexiaLogo size="sm" showTagline />
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#9CA3AF]">
            <a href="#metodologia" className="hover:text-[#F3F4F6]">
              Metodologia
            </a>
            <a href="#planos" className="hover:text-[#F3F4F6]">
              Planos
            </a>
            <Link href="/login" className="hover:text-[#F3F4F6]">
              Acessar conta
            </Link>
            <span>© 2026 APEXIA</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
