"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface LoginFormProps {
  callbackUrl: string;
  selectedPlan?: string;
  initialError?: string;
  googleConfigured: boolean;
  resendConfigured: boolean;
}

const PLAN_LABELS: Record<string, string> = {
  FREE: "Plano Free — R$ 0",
  PRO: "Plano Pro — R$ 29,90/mês",
  ELITE: "Plano Elite — R$ 49,90/mês",
};

function GoogleMark() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"
      />
      <path
        fill="#34A853"
        d="M3.6 7.3l3.2 2.3C7.7 7.4 9.7 6 12 6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.4 3.6 7.3z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.5c2.6 0 4.8-.9 6.4-2.4l-3-2.4c-.8.6-1.9 1-3.4 1-2.5 0-4.6-1.7-5.4-4l-3.2 2.5c1.5 3 4.7 5.3 8.6 5.3z"
      />
      <path
        fill="#4285F4"
        d="M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.4-1.1 2.4-2.1 3.1l3 2.4c1.8-1.6 2.7-4.1 2.7-7.8z"
      />
    </svg>
  );
}

export function LoginForm({
  callbackUrl,
  selectedPlan,
  initialError,
  googleConfigured,
  resendConfigured,
}: LoginFormProps) {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [otpDigits, setOtpDigits] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: "error" | "warning" | "success";
    message: string;
  } | null>(
    initialError
      ? {
          type: "error",
          message:
            "Não foi possível concluir a autenticação. Tente novamente ou use outro método.",
        }
      : null
  );

  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const normalizedPlan = selectedPlan?.toUpperCase();
  const planBadgeText =
    normalizedPlan && PLAN_LABELS[normalizedPlan]
      ? PLAN_LABELS[normalizedPlan]
      : null;

  async function handleGoogleLogin() {
    setFeedback(null);
    if (!googleConfigured) {
      setFeedback({
        type: "warning",
        message:
          "Google OAuth ainda não configurado neste ambiente. Defina GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET no arquivo .env.",
      });
      return;
    }

    setIsGoogleLoading(true);
    try {
      await signIn("google", { callbackUrl });
    } catch {
      setFeedback({
        type: "error",
        message: "Erro ao iniciar autenticação com Google.",
      });
      setIsGoogleLoading(false);
    }
  }

  async function handleRequestOtp(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setFeedback({
        type: "error",
        message: "Digite seu endereço de e-mail para receber o código.",
      });
      return;
    }

    setIsSendingOtp(true);
    try {
      const response = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setFeedback({
          type:
            data.code === "RESEND_NOT_CONFIGURED" ||
            data.code === "DATABASE_UNAVAILABLE"
              ? "warning"
              : "error",
          message:
            data.message || "Não foi possível enviar o código de acesso.",
        });
        return;
      }

      setStep("otp");
      setOtpDigits(["", "", "", "", "", ""]);
      setResendCooldown(60);
      setFeedback({
        type: "success",
        message:
          data.message || "Enviamos um código de 6 dígitos para o seu e-mail.",
      });
      window.setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 60);
    } catch {
      setFeedback({
        type: "error",
        message: "Erro de conexão ao solicitar código. Tente novamente.",
      });
    } finally {
      setIsSendingOtp(false);
    }
  }

  function handleOtpChange(index: number, rawValue: string) {
    const clean = rawValue.replace(/\D/g, "");

    if (clean.length > 1) {
      const next = [...otpDigits];
      for (let i = 0; i < 6; i++) {
        next[i] = clean[i] ?? "";
      }
      setOtpDigits(next);
      const focusIdx = Math.min(clean.length, 5);
      otpInputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);

    if (clean && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  }

  function handleOtpKeyDown(
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    const code = otpDigits.join("");
    if (code.length !== 6) {
      setFeedback({
        type: "error",
        message: "Informe os 6 dígitos enviados para o seu e-mail.",
      });
      return;
    }

    setIsVerifyingOtp(true);
    try {
      const result = await signIn("email-otp", {
        email: email.trim(),
        code,
        redirect: false,
        callbackUrl,
      });

      if (!result || result.error) {
        setFeedback({
          type: "error",
          message:
            "Código inválido ou expirado. Verifique o e-mail ou solicite um novo código.",
        });
        setIsVerifyingOtp(false);
        return;
      }

      router.push(result.url || callbackUrl);
      router.refresh();
    } catch {
      setFeedback({
        type: "error",
        message: "Falha ao validar código de acesso. Tente novamente.",
      });
      setIsVerifyingOtp(false);
    }
  }

  return (
    <div className="surface-elevated w-full rounded-2xl p-6 sm:p-8">
      <div className="space-y-2">
        {planBadgeText ? (
          <Badge variant="emerald" className="mb-1">
            {planBadgeText}
          </Badge>
        ) : null}
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#F3F4F6]">
          {step === "email"
            ? "Acesse sua conta APEXIA"
            : "Confirme o código de acesso"}
        </h1>
        <p className="text-sm leading-relaxed text-[#9CA3AF]">
          {step === "email"
            ? "Entre com Google ou receba um código único de 6 dígitos no seu e-mail — sem senhas para memorizar."
            : `Digite o código de 6 dígitos enviado para ${email.trim()}.`}
        </p>
      </div>

      {feedback ? (
        <div
          role="alert"
          className={`mt-5 flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-xs leading-relaxed ${
            feedback.type === "error"
              ? "border-[#EF4444]/35 bg-[#EF4444]/10 text-[#FCA5A5]"
              : feedback.type === "warning"
                ? "border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#FCD34D]"
                : "border-[#10B981]/35 bg-[#10B981]/10 text-[#6EE7B7]"
          }`}
        >
          {feedback.type === "error" ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
          ) : feedback.type === "warning" ? (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
          )}
          <span>{feedback.message}</span>
        </div>
      ) : null}

      {step === "email" ? (
        <div className="mt-6 space-y-5">
          {/* Google OAuth */}
          <div className="space-y-2">
            <Button
              id="login-google-btn"
              type="button"
              variant="secondary"
              size="lg"
              className="w-full justify-center"
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading || isSendingOtp}
            >
              {isGoogleLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <GoogleMark />
              )}
              <span>Continuar com Google</span>
            </Button>
            {!googleConfigured ? (
              <p className="text-[11px] text-[#9CA3AF]">
                Google OAuth aguardando{" "}
                <code className="text-[#F59E0B]">GOOGLE_CLIENT_ID</code> e{" "}
                <code className="text-[#F59E0B]">GOOGLE_CLIENT_SECRET</code> no{" "}
                <code className="text-[#F3F4F6]">.env</code>.
              </p>
            ) : null}
          </div>

          <div className="relative flex items-center py-1">
            <Separator className="flex-1" />
            <span className="px-3 text-xs text-[#9CA3AF]">
              ou continue sem senha
            </span>
            <Separator className="flex-1" />
          </div>

          {/* Passwordless Email OTP via Resend */}
          <form onSubmit={handleRequestOtp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login-email-input">E-mail</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                <Input
                  id="login-email-input"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="voce@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button
              id="login-send-otp-btn"
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSendingOtp || isGoogleLoading}
            >
              {isSendingOtp ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Enviando código...</span>
                </>
              ) : (
                <span>Enviar código de 6 dígitos</span>
              )}
            </Button>

            {!resendConfigured ? (
              <p className="text-[11px] text-[#9CA3AF]">
                Envio real por e-mail aguardando{" "}
                <code className="text-[#F59E0B]">RESEND_API_KEY</code> no{" "}
                <code className="text-[#F3F4F6]">.env</code>.
              </p>
            ) : null}
          </form>
        </div>
      ) : (
        <form onSubmit={handleVerifyOtp} className="mt-6 space-y-5">
          <div className="space-y-2.5">
            <Label htmlFor="otp-digit-0">Código de verificação</Label>
            <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
              {otpDigits.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-digit-${index}`}
                  ref={(el) => {
                    otpInputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  maxLength={6}
                  aria-label={`Dígito ${index + 1} do código`}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="metric-value h-12 w-full rounded-lg border border-[#262C3A] bg-[#0B0D10] text-center text-xl font-bold text-[#F3F4F6] transition-colors focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/20"
                />
              ))}
            </div>
          </div>

          <Button
            id="login-verify-otp-btn"
            type="submit"
            size="lg"
            className="w-full"
            disabled={isVerifyingOtp}
          >
            {isVerifyingOtp ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Verificando...</span>
              </>
            ) : (
              <span>Verificar e entrar</span>
            )}
          </Button>

          <div className="flex items-center justify-between gap-2 pt-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setStep("email");
                setFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 text-[#9CA3AF] transition-colors hover:text-[#F3F4F6] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Alterar e-mail
            </button>

            <button
              type="button"
              disabled={resendCooldown > 0 || isSendingOtp}
              onClick={(e) => void handleRequestOtp(e)}
              className="font-medium text-[#10B981] transition-colors hover:text-[#34D399] disabled:cursor-not-allowed disabled:text-[#6B7280] cursor-pointer"
            >
              {resendCooldown > 0
                ? `Reenviar em ${resendCooldown}s`
                : "Reenviar código"}
            </button>
          </div>
        </form>
      )}

      <div className="mt-6 flex items-center gap-2 border-t border-[#262C3A] pt-4 text-[11px] text-[#9CA3AF]">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
        <span>
          Sessão criptografada via Auth.js v5. Sem senhas armazenadas.
        </span>
      </div>
    </div>
  );
}
