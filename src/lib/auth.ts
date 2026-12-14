import NextAuth, { type NextAuthConfig } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import type { Plan, SubscriptionStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getAuthSecret, isGoogleAuthConfigured } from "@/lib/auth-env";
import { normalizeEmail, verifyAndConsumeEmailOtp } from "@/lib/otp";

async function ensureDefaultSubscription(userId: string) {
  try {
    await prisma.subscription.upsert({
      where: { userId },
      update: {},
      create: {
        userId,
        plan: "FREE",
        status: "ACTIVE",
      },
    });
  } catch (error) {
    console.error("[APEXIA Auth] Não foi possível garantir assinatura padrão:", error);
  }
}

const providers: NextAuthConfig["providers"] = [];

if (isGoogleAuthConfigured()) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
    })
  );
}

providers.push(
  Credentials({
    id: "email-otp",
    name: "Código por E-mail",
    credentials: {
      email: { label: "E-mail", type: "email" },
      code: { label: "Código de 6 dígitos", type: "text" },
    },
    async authorize(credentials) {
      const rawEmail =
        typeof credentials?.email === "string" ? credentials.email : "";
      const rawCode =
        typeof credentials?.code === "string" ? credentials.code : "";

      if (!rawEmail || !rawCode) {
        return null;
      }

      const isValid = await verifyAndConsumeEmailOtp(rawEmail, rawCode);
      if (!isValid) {
        return null;
      }

      const email = normalizeEmail(rawEmail);

      try {
        const user = await prisma.user.upsert({
          where: { email },
          update: {
            emailVerified: new Date(),
          },
          create: {
            email,
            emailVerified: new Date(),
            name: email.split("@")[0],
          },
        });

        await ensureDefaultSubscription(user.id);

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        };
      } catch (error) {
        console.error("[APEXIA Auth] Erro ao autenticar usuário OTP:", error);
        return null;
      }
    },
  })
);

export const authConfig: NextAuthConfig = {
  adapter: PrismaAdapter(prisma),
  secret: getAuthSecret(),
  trustHost: true,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers,
  events: {
    async createUser({ user }) {
      if (user.id) {
        await ensureDefaultSubscription(user.id);
      }
    },
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.userId = user.id;
      }

      const userId =
        typeof token.userId === "string" ? token.userId : token.sub;

      if (userId && (!token.plan || user)) {
        try {
          const subscription = await prisma.subscription.findUnique({
            where: { userId },
            select: { plan: true, status: true },
          });

          token.plan = subscription?.plan ?? "FREE";
          token.subscriptionStatus = subscription?.status ?? "ACTIVE";
        } catch {
          token.plan = (token.plan as Plan | undefined) ?? "FREE";
          token.subscriptionStatus =
            (token.subscriptionStatus as SubscriptionStatus | undefined) ??
            "ACTIVE";
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id =
          typeof token.userId === "string"
            ? token.userId
            : (token.sub ?? "");
        session.user.plan = (token.plan as Plan | undefined) ?? "FREE";
        session.user.subscriptionStatus =
          (token.subscriptionStatus as SubscriptionStatus | undefined) ??
          "ACTIVE";
      }
      return session;
    },
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
