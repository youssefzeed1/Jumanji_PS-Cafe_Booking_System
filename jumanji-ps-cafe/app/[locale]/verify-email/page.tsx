import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { AuthCard } from "@/components/auth/auth-card";
import { ResendVerification } from "@/components/auth/resend-verification";

export const metadata: Metadata = {
  title: "Verify Your Email",
};

export default async function VerifyEmailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ email?: string }>;
}) {
  const { locale } = await params;
  const { email = "" } = await searchParams;
  const localePath = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  return (
    <AuthCard title="Check your email" localePath={localePath}>
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-jumanji-radial">
          <Mail className="h-6 w-6 text-jumanji-yellow" />
        </div>
        <p className="text-sm text-muted">
          We sent a verification link to{" "}
          <span className="font-semibold text-foreground">{email || "your email"}</span>. Click it
          to activate your account.
        </p>
        <ResendVerification email={email} />
      </div>
    </AuthCard>
  );
}
