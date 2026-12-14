import { createHash, randomInt } from "crypto";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { getEmailFrom, isResendConfigured } from "@/lib/auth-env";
import {
  buildApexiaOtpEmailHtml,
  buildApexiaOtpEmailText,
} from "@/lib/emails/otp-email";

const OTP_EXPIRATION_MINUTES = 15;
const OTP_IDENTIFIER_PREFIX = "otp:";

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getOtpIdentifier(email: string): string {
  return `${OTP_IDENTIFIER_PREFIX}${normalizeEmail(email)}`;
}

function hashOtpToken(email: string, code: string): string {
  const secret = process.env.AUTH_SECRET?.trim() || "apexia-otp-salt";
  return createHash("sha256")
    .update(`${normalizeEmail(email)}:${code}:${secret}`)
    .digest("hex");
}

export function generateSixDigitCode(): string {
  return randomInt(100000, 1000000).toString();
}

export interface RequestOtpResult {
  ok: boolean;
  code?: "INVALID_EMAIL" | "RESEND_NOT_CONFIGURED" | "DATABASE_UNAVAILABLE" | "SEND_FAILED";
  message: string;
}

export async function requestEmailOtp(rawEmail: string): Promise<RequestOtpResult> {
  const email = normalizeEmail(rawEmail);

  if (!isValidEmail(email)) {
    return {
      ok: false,
      code: "INVALID_EMAIL",
      message: "Informe um endereço de e-mail válido.",
    };
  }

  if (!isResendConfigured()) {
    return {
      ok: false,
      code: "RESEND_NOT_CONFIGURED",
      message:
        "Envio por e-mail indisponível: configure RESEND_API_KEY no arquivo .env para ativar o login sem senha.",
    };
  }

  const code = generateSixDigitCode();
  const identifier = getOtpIdentifier(email);
  const hashedToken = hashOtpToken(email, code);
  const expires = new Date(Date.now() + OTP_EXPIRATION_MINUTES * 60 * 1000);

  try {
    await prisma.$transaction([
      prisma.verificationToken.deleteMany({
        where: { identifier },
      }),
      prisma.verificationToken.create({
        data: {
          identifier,
          token: hashedToken,
          expires,
        },
      }),
    ]);
  } catch (error) {
    console.error("[APEXIA OTP] Falha ao persistir VerificationToken:", error);
    return {
      ok: false,
      code: "DATABASE_UNAVAILABLE",
      message:
        "Banco de dados indisponível no momento. Verifique DATABASE_URL e execute `npx prisma db push`.",
    };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: getEmailFrom(),
      to: email,
      subject: `${code} é seu código de acesso — APEXIA`,
      html: buildApexiaOtpEmailHtml({
        code,
        email,
        expiresInMinutes: OTP_EXPIRATION_MINUTES,
      }),
      text: buildApexiaOtpEmailText({
        code,
        email,
        expiresInMinutes: OTP_EXPIRATION_MINUTES,
      }),
    });

    if (error) {
      console.error("[APEXIA OTP] Erro retornado pela API do Resend:", error);
      return {
        ok: false,
        code: "SEND_FAILED",
        message:
          "Não foi possível enviar o e-mail de verificação. Verifique o domínio remetente e a chave RESEND_API_KEY.",
      };
    }

    return {
      ok: true,
      message: "Enviamos um código de 6 dígitos para o seu e-mail.",
    };
  } catch (error) {
    console.error("[APEXIA OTP] Erro ao comunicar com o Resend:", error);
    return {
      ok: false,
      code: "SEND_FAILED",
      message: "Erro ao conectar com o serviço de e-mail. Tente novamente em instantes.",
    };
  }
}

export async function verifyAndConsumeEmailOtp(
  rawEmail: string,
  rawCode: string
): Promise<boolean> {
  const email = normalizeEmail(rawEmail);
  const code = rawCode.replace(/\D/g, "").trim();

  if (!isValidEmail(email) || code.length !== 6) {
    return false;
  }

  const identifier = getOtpIdentifier(email);
  const hashedToken = hashOtpToken(email, code);

  try {
    const record = await prisma.verificationToken.findUnique({
      where: {
        identifier_token: {
          identifier,
          token: hashedToken,
        },
      },
    });

    if (!record) {
      return false;
    }

    // Consome o token imediatamente após localizar (uso único)
    await prisma.verificationToken.delete({
      where: {
        identifier_token: {
          identifier,
          token: hashedToken,
        },
      },
    });

    if (record.expires.getTime() < Date.now()) {
      return false;
    }

    return true;
  } catch (error) {
    console.error("[APEXIA OTP] Falha ao verificar OTP no banco:", error);
    return false;
  }
}
