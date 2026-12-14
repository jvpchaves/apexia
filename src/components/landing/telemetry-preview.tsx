"use client";

import { useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, Flame, Moon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PreviewTab = "overview" | "training" | "nutrition";

const READINESS_POINTS = [
  { day: "Seg", score: 78, x: 18, y: 58 },
  { day: "Ter", score: 84, x: 68, y: 42 },
  { day: "Qua", score: 71, x: 118, y: 74 },
  { day: "Qui", score: 63, x: 168, y: 92, caution: true },
  { day: "Sex", score: 81, x: 218, y: 50 },
  { day: "Sáb", score: 86, x: 268, y: 36 },
  { day: "Dom", score: 89, x: 318, y: 28 },
];

const CURVE_PATH = READINESS_POINTS.map((p, index) =>
  index === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`
).join(" ");

const AREA_PATH = `${CURVE_PATH} L 318 118 L 18 118 Z`;

export function TelemetryPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("overview");

  return (
    <div
      className="surface-elevated overflow-hidden rounded-2xl"
      aria-label="Prévia do painel analítico APEXIA"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262C3A] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <Activity className="h-4 w-4 text-[#10B981]" />
          <span className="font-display text-sm font-semibold tracking-tight text-[#F3F4F6]">
            Painel Biométrico · Ciclo 06
          </span>
        </div>

        <div
          className="inline-flex rounded-lg border border-[#262C3A] bg-[#0B0D10] p-0.5"
          role="tablist"
          aria-label="Módulos da prévia APEXIA"
        >
          {(
            [
              { id: "overview", label: "Prontidão" },
              { id: "training", label: "Treino" },
              { id: "nutrition", label: "Nutrição" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              id={`preview-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                activeTab === tab.id
                  ? "bg-[#151921] text-[#F3F4F6]"
                  : "text-[#9CA3AF] hover:text-[#F3F4F6]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        {activeTab === "overview" && (
          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#9CA3AF]">
                  Índice de Prontidão Hoje
                </p>
                <div className="mt-1.5 flex items-baseline gap-2.5">
                  <span className="metric-value text-4xl font-bold tracking-tight text-[#F3F4F6]">
                    89%
                  </span>
                  <span className="metric-value text-sm font-medium text-[#10B981]">
                    +6% vs. média 14d
                  </span>
                </div>
              </div>
              <Badge variant="emerald">Janela ótima</Badge>
            </div>

            {/* Readiness Curve */}
            <div className="rounded-xl border border-[#262C3A] bg-[#0B0D10] px-4 pt-4 pb-3">
              <div className="mb-2 flex items-center justify-between text-[11px] text-[#9CA3AF]">
                <span>Evolução semanal de prontidão</span>
                <span className="metric-value text-[#F3F4F6]">7 dias</span>
              </div>
              <svg
                viewBox="0 0 336 134"
                className="h-32 w-full overflow-visible"
                role="img"
                aria-label="Gráfico de prontidão semanal entre 63% e 89%"
              >
                <defs>
                  <linearGradient
                    id="apexia-readiness-fill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Reference Lines */}
                <line
                  x1="12"
                  y1="30"
                  x2="324"
                  y2="30"
                  stroke="#262C3A"
                  strokeDasharray="3 4"
                  strokeWidth="1"
                />
                <line
                  x1="12"
                  y1="74"
                  x2="324"
                  y2="74"
                  stroke="#262C3A"
                  strokeDasharray="3 4"
                  strokeWidth="1"
                />

                <path d={AREA_PATH} fill="url(#apexia-readiness-fill)" />
                <path
                  d={CURVE_PATH}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {READINESS_POINTS.map((point) => (
                  <g key={point.day}>
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={point.caution ? 4.5 : 3.5}
                      fill={point.caution ? "#F59E0B" : "#10B981"}
                      stroke="#0B0D10"
                      strokeWidth="2"
                    />
                    <text
                      x={point.x}
                      y="130"
                      textAnchor="middle"
                      fill="#9CA3AF"
                      fontSize="10"
                    >
                      {point.day}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Key Daily Signals */}
            <div className="divide-y divide-[#262C3A] border-t border-[#262C3A]">
              <div className="flex items-center justify-between py-3 text-sm">
                <div className="flex items-center gap-2.5 text-[#F3F4F6]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>Superiores A · Progressão +2,5 kg autorizada</span>
                </div>
                <span className="metric-value text-xs text-[#9CA3AF]">
                  68 min
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-sm">
                <div className="flex items-center gap-2.5 text-[#F3F4F6]">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  <span>Quinta-feira · Sono 42 min abaixo da meta</span>
                </div>
                <span className="metric-value text-xs text-[#F59E0B]">
                  Atenção
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 text-sm">
                <div className="flex items-center gap-2.5 text-[#F3F4F6]">
                  <Flame className="h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>Meta calórica ajustada ao gasto real</span>
                </div>
                <span className="metric-value text-xs text-[#F3F4F6]">
                  2.640 kcal
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "training" && (
          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#9CA3AF]">
                  Sessão Prescrita · Hipertrofia
                </p>
                <p className="font-display mt-1 text-2xl font-bold tracking-tight text-[#F3F4F6]">
                  Superiores A — Empurrar &amp; Puxar
                </p>
              </div>
              <Badge variant="emerald">RPE Alvo 8.0</Badge>
            </div>

            <div className="divide-y divide-[#262C3A] rounded-xl border border-[#262C3A] bg-[#0B0D10]">
              {[
                {
                  name: "Supino Inclinado com Halteres",
                  sets: "4 × 8–10",
                  load: "34 kg",
                  delta: "+2 kg",
                  status: "emerald",
                },
                {
                  name: "Remada Curvada Pronada",
                  sets: "4 × 8–10",
                  load: "82 kg",
                  delta: "+2,5 kg",
                  status: "emerald",
                },
                {
                  name: "Desenvolvimento Militar",
                  sets: "3 × 10",
                  load: "50 kg",
                  delta: "Manter",
                  status: "amber",
                },
                {
                  name: "Barra Fixa Neutra com Carga",
                  sets: "3 × 8",
                  load: "+10 kg",
                  delta: "+1 rep",
                  status: "emerald",
                },
              ].map((exercise) => (
                <div
                  key={exercise.name}
                  className="flex items-center justify-between gap-3 px-4 py-3.5"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F3F4F6]">
                      {exercise.name}
                    </p>
                    <p className="metric-value mt-0.5 text-xs text-[#9CA3AF]">
                      {exercise.sets} · Carga alvo {exercise.load}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "metric-value text-xs font-semibold",
                      exercise.status === "emerald"
                        ? "text-[#10B981]"
                        : "text-[#F59E0B]"
                    )}
                  >
                    {exercise.delta}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
              <span>Volume total projetado</span>
              <span className="metric-value font-semibold text-[#F3F4F6]">
                11.840 kg · Deload em 2 semanas
              </span>
            </div>
          </div>
        )}

        {activeTab === "nutrition" && (
          <div className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#9CA3AF]">
                  Protocolo Metabólico · Dia de Treino
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="metric-value text-3xl font-bold tracking-tight text-[#F3F4F6]">
                    2.640
                  </span>
                  <span className="text-sm text-[#9CA3AF]">kcal / dia</span>
                </div>
              </div>
              <Badge variant="emerald">Superávit +210 kcal</Badge>
            </div>

            <div className="space-y-4 rounded-xl border border-[#262C3A] bg-[#0B0D10] p-4">
              {[
                {
                  label: "Proteínas",
                  current: "184 g",
                  target: "185 g",
                  pct: 99,
                  barColor: "bg-[#10B981]",
                },
                {
                  label: "Carboidratos",
                  current: "290 g",
                  target: "320 g",
                  pct: 91,
                  barColor: "bg-[#10B981]",
                },
                {
                  label: "Gorduras",
                  current: "68 g",
                  target: "70 g",
                  pct: 97,
                  barColor: "bg-[#10B981]",
                },
                {
                  label: "Hidratação",
                  current: "2,4 L",
                  target: "3,4 L",
                  pct: 70,
                  barColor: "bg-[#F59E0B]",
                },
              ].map((macro) => (
                <div key={macro.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F3F4F6]">
                      {macro.label}
                    </span>
                    <span className="metric-value text-[#9CA3AF]">
                      <strong className="text-[#F3F4F6]">
                        {macro.current}
                      </strong>{" "}
                      / {macro.target}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1B212C]">
                    <div
                      className={cn("h-full rounded-full", macro.barColor)}
                      style={{ width: `${macro.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5">
                <Moon className="h-3.5 w-3.5 text-[#F59E0B]" />
                Carboidrato pós-treino priorizado para recuperação
              </span>
              <span className="metric-value text-[#10B981]">94% adesão</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
