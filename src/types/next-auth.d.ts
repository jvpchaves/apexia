import type { Plan, SubscriptionStatus } from "@prisma/client";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      plan: Plan;
      subscriptionStatus: SubscriptionStatus;
    } & DefaultSession["user"];
  }
}
