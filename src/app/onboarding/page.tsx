import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { auth } from "@/lib/auth";
import { ApexiaLogo } from "@/components/apexia-logo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Onboarding",
  description: "Diagnóstico inicial de saúde, treino e nutrição na APEXIA.",
};

export default async function OnboardingPage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6]">
      <header className="border-b border-[#262C3A]">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <ApexiaLogo size="sm" />
          <span className="text-xs text-[#9CA3AF]">
            {session?.user?.email}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#10B981]">
          Diagnóstico Inicial
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-tight">
          Vamos calibrar a APEXIA para a sua fisiologia.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
          Esta rota está protegida por autenticação e pronta para receber o
          fluxo de anamnese, objetivos físicos, frequência semanal e metas
          nutricionais nas próximas etapas.
        </p>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Estrutura base ativa</CardTitle>
            <CardDescription>
              Conta autenticada com plano {session?.user?.plan ?? "FREE"}.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2.5 text-sm text-[#F3F4F6]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                Sessão Auth.js v5 ativa em runtime Node.js
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                Proteção de rotas aplicada em /dashboard/* e /onboarding/*
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                Modelo Subscription vinculado ao usuário no Prisma
              </li>
            </ul>

            <div className="pt-2">
              <Button asChild>
                <Link href="/dashboard">
                  Ir para o Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
