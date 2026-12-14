/**
 * Helpers para checar variáveis de ambiente de autenticação sem quebrar
 * a inicialização local quando chaves opcionais estiverem vazias.
 */

export function isGoogleAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export function getEmailFrom(): string {
  return process.env.EMAIL_FROM?.trim() || "APEXIA <onboarding@resend.dev>";
}

export function getAuthSecret(): string {
  const configured =
    process.env.AUTH_SECRET?.trim() || process.env.NEXTAUTH_SECRET?.trim();
  if (configured) {
    return configured;
  }

  // Fallback seguro apenas para evitar crash ao rodar localmente sem .env configurado.
  return "apexia-dev-fallback-secret-configure-AUTH_SECRET-em-producao";
}

export function getAuthProviderStatus() {
  return {
    googleConfigured: isGoogleAuthConfigured(),
    resendConfigured: isResendConfigured(),
  };
}
