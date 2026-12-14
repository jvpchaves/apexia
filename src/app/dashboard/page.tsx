import type { Metadata } from "next";
import Link from "next/link";
import { Activity, Flame, LogOut, SlidersHorizontal } from "lucide-react";
import { auth, signOut } from "@/lib/auth";
import { ApexiaLogo } from "@/components/apexia-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Painel central de performance física, treino e nutrição APEXIA.",
};

export default async function DashboardPage() {
  const session = await auth();
  const user = session?.user;

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F3F4F6]">
      <header className="border-b border-[#262C3A] bg-[#0B0D10]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/dashboard">
            <ApexiaLogo size="sm" />
          </Link>

          <div className="flex items-center gap-3">
            <Badge variant="emerald">Plano {user?.plan ?? "FREE"}</Badge>
            <Button asChild variant="outline" size="sm">
              <Link href="/onboarding">Onboarding</Link>
            </Button>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/login" });
              }}
            >
              <Button type="submit" variant="ghost" size="sm">
                <LogOut className="h-4 w-4" />
                Sair
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#262C3A] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#10B981]">
              Painel do Atleta
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight">
              Bem-vindo, {user?.name || user?.email}
            </h1>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              Sua base autenticada está pronta para receber os módulos de
              treino, nutrição e biometria.
            </p>
          </div>
          <Button asChild>
            <Link href="/onboarding">Configurar perfil físico</Link>
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Activity className="h-5 w-5 text-[#10B981]" />
              <CardTitle className="mt-2">Prontidão Diária</CardTitle>
              <CardDescription>
                Aguardando dados do seu diagnóstico inicial.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="metric-value text-3xl font-bold text-[#F3F4F6]">
                --%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <SlidersHorizontal className="h-5 w-5 text-[#10B981]" />
              <CardTitle className="mt-2">Protocolo de Treino</CardTitle>
              <CardDescription>
                Periodização e progressão de cargas.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[#9CA3AF]">
                Conclua o onboarding para gerar seu primeiro ciclo semanal.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Flame className="h-5 w-5 text-[#F59E0B]" />
              <CardTitle className="mt-2">Meta Metabólica</CardTitle>
              <CardDescription>
                Calorias e macronutrientes adaptativos.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="metric-value text-3xl font-bold text-[#F3F4F6]">
                -- kcal
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
