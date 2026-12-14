import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { auth } from "@/lib/auth";
import { getAuthProviderStatus } from "@/lib/auth-env";
import { ApexiaLogo } from "@/components/apexia-logo";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Entrar",
  description:
    "Acesse sua conta APEXIA com Google ou código único enviado por e-mail.",
};

interface LoginPageProps {
  searchParams: Promise<{
    callbackUrl?: string;
    plan?: string;
    error?: string;
  }>;
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const rawCallback = params.callbackUrl;
  const safeCallbackUrl =
    rawCallback && rawCallback.startsWith("/") && !rawCallback.startsWith("//")
      ? rawCallback
      : "/dashboard";

  const session = await auth();
  if (session?.user) {
    redirect(safeCallbackUrl);
  }

  const { googleConfigured, resendConfigured } = getAuthProviderStatus();

  return (
    <LoginForm
      callbackUrl={safeCallbackUrl}
      selectedPlan={params.plan}
      initialError={params.error}
      googleConfigured={googleConfigured}
      resendConfigured={resendConfigured}
    />
  );
}

function LoginFormSkeleton() {
  return (
    <div className="surface-elevated w-full rounded-2xl p-6 sm:p-8">
      <div className="h-7 w-48 animate-pulse rounded-md bg-[#1B212C]" />
      <div className="mt-3 h-4 w-full animate-pulse rounded-md bg-[#1B212C]" />
      <div className="mt-6 h-12 w-full animate-pulse rounded-lg bg-[#1B212C]" />
      <div className="mt-6 h-11 w-full animate-pulse rounded-lg bg-[#1B212C]" />
      <div className="mt-4 h-12 w-full animate-pulse rounded-lg bg-[#1B212C]" />
    </div>
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0D10] text-[#F3F4F6]">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-6 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar para a página inicial
        </Link>
        <Link href="/" aria-label="APEXIA">
          <ApexiaLogo size="sm" />
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10 sm:px-6">
        <Suspense fallback={<LoginFormSkeleton />}>
          <LoginContent searchParams={searchParams} />
        </Suspense>
      </main>

      <footer className="py-6 text-center text-xs text-[#6B7280]">
        © 2026 APEXIA · Inteligência aplicada à sua evolução física
      </footer>
    </div>
  );
}
