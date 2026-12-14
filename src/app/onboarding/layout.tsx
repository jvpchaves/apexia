import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

async function OnboardingAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/onboarding");
  }

  return <>{children}</>;
}

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0B0D10] text-sm text-[#9CA3AF]">
          Preparando onboarding APEXIA...
        </div>
      }
    >
      <OnboardingAuthGuard>{children}</OnboardingAuthGuard>
    </Suspense>
  );
}
