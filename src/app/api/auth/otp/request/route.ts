import { NextResponse } from "next/server";
import { requestEmailOtp } from "@/lib/otp";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      email?: unknown;
    } | null;

    const email = typeof body?.email === "string" ? body.email : "";
    const result = await requestEmailOtp(email);

    if (!result.ok) {
      const status =
        result.code === "INVALID_EMAIL"
          ? 400
          : result.code === "RESEND_NOT_CONFIGURED" ||
              result.code === "DATABASE_UNAVAILABLE"
            ? 503
            : 502;

      return NextResponse.json(
        {
          ok: false,
          code: result.code,
          message: result.message,
        },
        { status }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: result.message,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[APEXIA OTP API] Erro inesperado:", error);
    return NextResponse.json(
      {
        ok: false,
        code: "SEND_FAILED",
        message: "Não foi possível processar sua solicitação agora.",
      },
      { status: 500 }
    );
  }
}
