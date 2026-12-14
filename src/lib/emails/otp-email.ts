interface OtpEmailParams {
  code: string;
  email: string;
  expiresInMinutes?: number;
}

export function buildApexiaOtpEmailHtml({
  code,
  email,
  expiresInMinutes = 15,
}: OtpEmailParams): string {
  const formattedCode = `${code.slice(0, 3)} ${code.slice(3)}`;

  return `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="dark" />
    <meta name="supported-color-schemes" content="dark" />
    <title>Seu código de acesso — APEXIA</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0B0D10;color:#F3F4F6;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0B0D10;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:520px;background-color:#151921;border:1px solid #262C3A;border-radius:16px;overflow:hidden;">
            <!-- Accent Top Line -->
            <tr>
              <td style="height:3px;background-color:#10B981;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <!-- Brand Header -->
            <tr>
              <td style="padding:32px 32px 20px 32px;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="width:10px;height:10px;background-color:#10B981;border-radius:2px;">&nbsp;</td>
                    <td style="padding-left:10px;font-family:'Space Grotesk','Inter',sans-serif;font-size:18px;font-weight:700;letter-spacing:0.14em;color:#F3F4F6;">
                      APEXIA
                    </td>
                  </tr>
                </table>
                <p style="margin:8px 0 0 0;font-size:12px;letter-spacing:0.04em;color:#9CA3AF;">
                  Inteligência aplicada à sua evolução física
                </p>
              </td>
            </tr>
            <!-- Main Copy -->
            <tr>
              <td style="padding:8px 32px 24px 32px;">
                <h1 style="margin:0 0 12px 0;font-family:'Space Grotesk','Inter',sans-serif;font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-0.02em;color:#F3F4F6;">
                  Seu código de verificação
                </h1>
                <p style="margin:0;font-size:15px;line-height:1.6;color:#9CA3AF;">
                  Use o código de 6 dígitos abaixo para entrar com segurança na sua conta <strong style="color:#F3F4F6;font-weight:500;">${email}</strong>.
                </p>
              </td>
            </tr>
            <!-- OTP Box -->
            <tr>
              <td style="padding:0 32px 24px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0B0D10;border:1px solid #262C3A;border-radius:12px;">
                  <tr>
                    <td align="center" style="padding:26px 16px;">
                      <span style="display:inline-block;font-family:'Space Grotesk','SFMono-Regular',Consolas,monospace;font-size:38px;font-weight:700;letter-spacing:0.22em;color:#10B981;padding-left:0.22em;">
                        ${formattedCode}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <!-- Expiration & Security Notice -->
            <tr>
              <td style="padding:0 32px 32px 32px;">
                <p style="margin:0 0 10px 0;font-size:13px;line-height:1.6;color:#9CA3AF;">
                  Este código expira em <strong style="color:#F3F4F6;">${expiresInMinutes} minutos</strong> e pode ser utilizado apenas uma vez.
                </p>
                <p style="margin:0;font-size:12px;line-height:1.6;color:#6B7280;">
                  Se você não solicitou este acesso, ignore este e-mail com segurança. Nenhuma alteração foi feita na sua conta.
                </p>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="padding:18px 32px;background-color:#0F131A;border-top:1px solid #262C3A;">
                <p style="margin:0;font-size:11px;color:#6B7280;letter-spacing:0.02em;">
                  © ${new Date().getFullYear()} APEXIA · Performance Física, Treino &amp; Nutrição
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildApexiaOtpEmailText({
  code,
  email,
  expiresInMinutes = 15,
}: OtpEmailParams): string {
  return [
    "APEXIA — Inteligência aplicada à sua evolução física",
    "",
    `Seu código de verificação para ${email}: ${code}`,
    "",
    `Este código expira em ${expiresInMinutes} minutos e pode ser usado apenas uma vez.`,
    "Se você não solicitou este acesso, ignore esta mensagem.",
  ].join("\n");
}
